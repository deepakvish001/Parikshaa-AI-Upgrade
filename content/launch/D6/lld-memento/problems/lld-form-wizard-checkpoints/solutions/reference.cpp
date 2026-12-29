#include <bits/stdc++.h>
using namespace std;

struct Route {
    virtual ~Route() = default;
    virtual string next(const string& page, const map<string, string>& form) = 0;
};

class Wizard {
    struct Checkpoint {
        string name, page;
        map<string, string> form;
    };
    shared_ptr<Route> route;
    string open;
    map<string, string> fields;
    vector<Checkpoint> checkpoints;  // oldest first

    vector<Checkpoint>::iterator at(const string& name) {
        return find_if(checkpoints.begin(), checkpoints.end(),
                       [&](const Checkpoint& c) { return c.name == name; });
    }

public:
    Wizard(shared_ptr<Route> route, const string& first) : route(move(route)), open(first) {}
    string page() const { return open; }
    bool fill(const string& field, const string& value) {
        if (open == "end") return false;
        fields[field] = value;
        return true;
    }
    vector<string> form() const {
        vector<string> result;
        for (const auto& f : fields) result.push_back(f.first + "=" + f.second);
        return result;
    }
    bool forward() {
        if (open == "end") return false;
        open = route->next(open, fields);
        return true;
    }
    void mark(const string& name) {
        auto old = at(name);
        if (old != checkpoints.end()) checkpoints.erase(old);
        checkpoints.push_back({name, open, fields});
    }
    bool goBack(const string& name) {
        auto it = at(name);
        if (it == checkpoints.end()) return false;
        open = it->page;
        fields = it->form;
        checkpoints.erase(it + 1, checkpoints.end());
        return true;
    }
    vector<string> marks() const {
        vector<string> names;
        for (const auto& c : checkpoints) names.push_back(c.name);
        return names;
    }
};

// ---- The program around your classes. ----
struct Ways : Route {
    vector<array<string, 4>> rules;
    int asked = 0;
    string next(const string& page, const map<string, string>& form) override {
        asked++;
        for (auto r = rules.rbegin(); r != rules.rend(); ++r) {
            if ((*r)[0] != page) continue;
            auto f = form.find((*r)[1]);
            if ((*r)[1] == "any" || (f != form.end() && f->second == (*r)[2])) return (*r)[3];
        }
        return "end";
    }
};

string yes(bool b) { return b ? "yes" : "no"; }

string joined(const vector<string>& words) {
    string text;
    for (const auto& w : words) text += (text.empty() ? "" : " ") + w;
    return text.empty() ? "-" : text;
}

int main() {
    int q, i;
    cin >> q;
    auto ways = make_shared<Ways>();
    vector<Wizard> wizards{Wizard(ways, "start"), Wizard(ways, "start")};
    Wizard* w = &wizards[0];
    while (q--) {
        string name, a, b, c, d;
        cin >> name;
        if (name == "way") { cin >> a >> b >> c >> d; ways->rules.push_back({a, b, c, d}); }
        else if (name == "use") { cin >> i; w = &wizards[i - 1]; }
        else if (name == "fill") { cin >> a >> b; cout << yes(w->fill(a, b)) << "\n"; }
        else if (name == "forward") { a = yes(w->forward()); cout << a << " " << w->page() << "\n"; }
        else if (name == "page") cout << w->page() << "\n";
        else if (name == "form") cout << joined(w->form()) << "\n";
        else if (name == "mark") { cin >> a; w->mark(a); }
        else if (name == "back") { cin >> a; cout << yes(w->goBack(a)) << "\n"; }
        else if (name == "marks") cout << joined(w->marks()) << "\n";
        else cout << ways->asked << "\n";
    }
}
