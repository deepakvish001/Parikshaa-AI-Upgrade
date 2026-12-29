#include <bits/stdc++.h>
using namespace std;

struct Part {
    virtual ~Part() = default;
    virtual string describe() const = 0;
};

using PartPtr = shared_ptr<Part>;
using Maker = function<PartPtr(const vector<PartPtr>&)>;

class Container {
    struct Rule {
        string lifetime;
        vector<string> needs;
        Maker maker;
    };
    map<string, Rule> rules;
    map<string, PartPtr> singles;
    bool started = false;

    set<string> reach(const string& from, bool onlyFresh) const {
        set<string> seen;
        vector<string> todo = rules.at(from).needs;
        while (!todo.empty()) {
            string name = todo.back();
            todo.pop_back();
            auto it = rules.find(name);
            if (it == rules.end() || !seen.insert(name).second) continue;
            const Rule& rule = it->second;
            if (!onlyFresh || rule.lifetime == "fresh") todo.insert(todo.end(), rule.needs.begin(), rule.needs.end());
        }
        return seen;
    }

    PartPtr part(const string& name, map<string, PartPtr>& request) {
        const Rule& rule = rules.at(name);
        auto& kept = rule.lifetime == "single" ? singles : request;
        bool keep = rule.lifetime != "fresh";
        if (keep && kept.count(name)) return kept[name];
        vector<PartPtr> needs;
        for (const auto& need : rule.needs) needs.push_back(part(need, request));
        PartPtr made = rule.maker(needs);
        if (keep) kept[name] = made;
        return made;
    }

public:
    bool put(const string& name, const string& lifetime, const vector<string>& needs, Maker maker) {
        if (started || rules.count(name)) return false;
        rules[name] = Rule{lifetime, needs, move(maker)};
        return true;
    }
    vector<string> check() const {
        vector<string> found;
        map<string, set<string>> all;
        for (const auto& [name, rule] : rules) {
            all[name] = reach(name, false);
            for (const auto& need : rule.needs)
                if (!rules.count(need)) found.push_back("missing:" + name + ":" + need);
        }
        for (const auto& [name, reached] : all) {
            string circle, first;
            for (const auto& other : reached) {
                if (!all[other].count(name)) continue;
                if (first.empty()) first = other;
                circle += (circle.empty() ? "" : "+") + other;
            }
            if (first == name) found.push_back("circle:" + circle);
        }
        for (const auto& [name, rule] : rules) {
            if (rule.lifetime != "single") continue;
            for (const auto& held : reach(name, true))
                if (rules.at(held).lifetime == "request") found.push_back("captive:" + name + ":" + held);
        }
        return found;
    }
    bool start() {
        if (started) return true;
        if (!check().empty()) return false;
        started = true;
        map<string, PartPtr> none;
        for (const auto& [name, rule] : rules)
            if (rule.lifetime == "single") part(name, none);
        return true;
    }
    PartPtr serve(const string& name) {
        if (!started || !rules.count(name)) return nullptr;
        map<string, PartPtr> request;
        return part(name, request);
    }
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
