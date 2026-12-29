#include <bits/stdc++.h>
using namespace std;

struct Route {
    virtual ~Route() = default;
    virtual string next(const string& page, const map<string, string>& form) = 0;
};

class Wizard {
public:
    Wizard(shared_ptr<Route> route, const string& first) {} // TODO
    string page() const { return ""; }
    bool fill(const string& field, const string& value) { return false; }
    vector<string> form() const { return {}; }
    bool forward() { return false; }
    void mark(const string& name) {}
    bool goBack(const string& name) { return false; }
    vector<string> marks() const { return {}; }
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
