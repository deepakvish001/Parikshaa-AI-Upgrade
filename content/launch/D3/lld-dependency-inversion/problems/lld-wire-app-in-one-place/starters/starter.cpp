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
        string name;
        vector<string> needs;
        shared_ptr<Maker> maker;
    };

    vector<Recipe> recipes;
    map<string, shared_ptr<Part>> made;

public:
    bool add(const string& name, const vector<string>& needs, shared_ptr<Maker> maker) {
        recipes.push_back({name, needs, maker});
        return true;
    }

    shared_ptr<Part> get(const string& name) {
        // TODO: this trusts the order in which the parts were added
        for (auto& recipe : recipes) {
            if (!made.count(recipe.name)) {
                vector<shared_ptr<Part>> parts;
                for (auto& need : recipe.needs)
                    if (made.count(need)) parts.push_back(made[need]);
                made[recipe.name] = recipe.maker->make(parts);
            }
            if (recipe.name == name) return made[name];
        }
        throw invalid_argument("missing " + name);
    }

    void closeAll() {
        for (auto& [name, part] : made) part->close();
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
