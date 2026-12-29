#include <bits/stdc++.h>
using namespace std;

struct Part {
    virtual ~Part() = default;
    virtual string describe() const = 0;
};

using PartPtr = shared_ptr<Part>;
using Maker = function<PartPtr(const vector<PartPtr>&)>;

class Container {
public:
    bool put(const string& name, const string& lifetime, const vector<string>& needs, Maker maker) { return false; } // TODO
    vector<string> check() const { return {}; }
    bool start() { return false; }
    PartPtr serve(const string& name) { return nullptr; }
};

// ---- The program around your classes. ----
int made = 0;

struct Thing : Part {
    string text;
    Thing(const string& name, const vector<PartPtr>& needs) : text(name + "#" + to_string(++made)) {
        for (size_t i = 0; i < needs.size(); i++) text += (i ? "," : "(") + needs[i]->describe();
        if (!needs.empty()) text += ")";
    }

    string describe() const override { return text; }
};

int main() {
    int q, k;
    cin >> q;
    auto box = make_unique<Container>();
    while (q--) {
        string command, name, lifetime;
        cin >> command;
        if (command == "new") box = make_unique<Container>();
        else if (command == "put") {
            cin >> name >> lifetime >> k;
            vector<string> needs(k);
            for (auto& need : needs) cin >> need;
            bool added = box->put(name, lifetime, needs, [name](const vector<PartPtr>& parts) { return make_shared<Thing>(name, parts); });
            cout << (added ? "yes" : "no") << "\n";
        } else if (command == "check") {
            string line;
            for (const auto& word : box->check()) line += (line.empty() ? "" : " ") + word;
            cout << (line.empty() ? "-" : line) << "\n";
        } else if (command == "start") cout << (box->start() ? "yes" : "no") << "\n";
        else {
            cin >> name;
            PartPtr part = box->serve(name);
            cout << (part ? part->describe() : "nothing") << "\n";
        }
    }
}
