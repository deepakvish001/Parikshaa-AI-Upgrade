#include <bits/stdc++.h>
using namespace std;

struct Part {
    virtual ~Part() = default;
    virtual string label() const = 0;
    virtual void close() = 0;
};

struct Maker {
    virtual ~Maker() = default;
    virtual shared_ptr<Part> make(const vector<shared_ptr<Part>>& parts) = 0;
};

class Wiring {
    struct Recipe {
        vector<string> needs;
        shared_ptr<Maker> maker;
    };
    map<string, Recipe> recipes;
    map<string, shared_ptr<Part>> made;
    vector<shared_ptr<Part>> order;

    void check(const string& name, vector<string>& path, set<string>& fine) const {
        if (made.count(name) || fine.count(name)) return;
        auto before = find(path.begin(), path.end(), name);
        if (before != path.end()) {
            string text = "circle ";
            for (; before != path.end(); ++before) text += *before + " ";
            throw invalid_argument(text + name);
        }
        auto recipe = recipes.find(name);
        if (recipe == recipes.end()) throw invalid_argument("missing " + name);
        path.push_back(name);
        for (const auto& need : recipe->second.needs) check(need, path, fine);
        path.pop_back();
        fine.insert(name);
    }

    shared_ptr<Part> make(const string& name) {
        if (!made.count(name)) {
            Recipe& recipe = recipes.at(name);
            vector<shared_ptr<Part>> parts;
            for (const auto& need : recipe.needs) parts.push_back(make(need));
            made[name] = recipe.maker->make(parts);
            order.push_back(made[name]);
        }
        return made[name];
    }

public:
    bool add(const string& name, const vector<string>& needs, shared_ptr<Maker> maker) {
        return recipes.insert({name, {needs, move(maker)}}).second;
    }
    shared_ptr<Part> get(const string& name) {
        vector<string> path;
        set<string> fine;
        check(name, path, fine);
        return make(name);
    }
    void closeAll() {
        for (auto part = order.rbegin(); part != order.rend(); ++part) (*part)->close();
        order.clear();
        made.clear();
    }
};

// ---- The program around your class. ----
struct NotingPart : Part {
    string text;
    explicit NotingPart(string text) : text(move(text)) {}
    string label() const override { return text; }
    void close() override { cout << "closed " << text << "\n"; }
};

struct NotingMaker : Maker {
    static inline int total = 0;
    string name;
    explicit NotingMaker(string name) : name(move(name)) {}
    shared_ptr<Part> make(const vector<shared_ptr<Part>>& parts) override {
        auto part = make_shared<NotingPart>(name + "#" + to_string(++total));
        cout << "made " << part->label() << " with";
        for (auto& p : parts) cout << " " << p->label();
        cout << (parts.empty() ? " -\n" : "\n");
        return part;
    }
};

int main() {
    int q, k;
    cin >> q;
    map<string, Wiring> wirings;
    map<string, vector<string>> lists;
    Wiring* wiring = &wirings["main"];
    while (q--) {
        string command, name, need;
        cin >> command;
        if (command == "in") {
            cin >> name;
            wiring = &wirings[name];
        } else if (command == "add") {
            cin >> name >> k;
            vector<string>& needs = lists[name];
            needs.assign(k, "");
            for (auto& n : needs) cin >> n;
            cout << (wiring->add(name, needs, make_shared<NotingMaker>(name)) ? "yes\n" : "no\n");
        } else if (command == "scribble") {
            cin >> name >> need;
            lists[name].push_back(need);
        } else if (command == "close") {
            wiring->closeAll();
        } else {
            cin >> name;
            try {
                string label = wiring->get(name)->label();
                cout << "got " << label << "\n";
            } catch (const invalid_argument& trouble) {
                cout << "refused " << trouble.what() << "\n";
            }
        }
    }
}
