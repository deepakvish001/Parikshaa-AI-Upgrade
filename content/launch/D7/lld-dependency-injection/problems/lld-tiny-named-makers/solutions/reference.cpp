#include <bits/stdc++.h>
using namespace std;

struct Part {
    virtual ~Part() = default;
    virtual string describe() const = 0;
};

class Container;
using Maker = function<shared_ptr<Part>(Container&)>;

class Container {
    map<string, Maker> makers;

public:
    bool put(const string& name, Maker maker) { return makers.insert_or_assign(name, move(maker)).second; }
    shared_ptr<Part> get(const string& name) {
        auto it = makers.find(name);
        if (it == makers.end()) throw invalid_argument("unknown " + name);
        return it->second(*this);
    }
    bool has(const string& name) const { return makers.count(name) > 0; }
    vector<string> names() const {
        vector<string> all;
        for (const auto& entry : makers) all.push_back(entry.first);
        return all;
    }
};

// ---- The program around your classes. ----
int made = 0;

string show(const shared_ptr<Part>& part) { return part ? part->describe() : "nothing"; }

struct Thing : Part {
    string text;
    Thing(const string& name, const vector<shared_ptr<Part>>& needs) {
        text = name + "#" + to_string(++made);
        for (size_t i = 0; i < needs.size(); i++) text += (i ? "," : "(") + show(needs[i]);
        if (!needs.empty()) text += ")";
    }
    string describe() const override { return text; }
};

Maker makerOf(string name) {
    int k;
    cin >> k;
    vector<string> needs(k);
    for (auto& need : needs) cin >> need;
    return [name, needs](Container& container) {
        vector<shared_ptr<Part>> parts;
        for (const auto& need : needs) parts.push_back(container.get(need));
        return make_shared<Thing>(name, parts);
    };
}

int main() {
    int q;
    cin >> q;
    map<string, Container> boxes;
    boxes["left"], boxes["right"];
    while (q--) {
        string command, box, name;
        cin >> command;
        if (command == "both") {
            cin >> name;
            Maker maker = makerOf(name);
            for (auto& entry : boxes) cout << (entry.second.put(name, maker) ? "new" : "replaced") << "\n";
            continue;
        }
        cin >> box;
        if (command == "names") {
            string line;
            for (const auto& x : boxes[box].names()) line += (line.empty() ? "" : " ") + x;
            cout << (line.empty() ? "-" : line) << "\n";
            continue;
        }
        cin >> name;
        if (command == "put") cout << (boxes[box].put(name, makerOf(name)) ? "new" : "replaced") << "\n";
        else if (command == "has") cout << (boxes[box].has(name) ? "yes" : "no") << "\n";
        else {
            try {
                cout << show(boxes[box].get(name)) << "\n";
            } catch (const invalid_argument& e) {
                cout << e.what() << "\n";
            }
        }
    }
}
