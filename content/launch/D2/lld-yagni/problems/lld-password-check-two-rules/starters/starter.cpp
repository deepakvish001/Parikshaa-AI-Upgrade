#include <bits/stdc++.h>
using namespace std;

struct PasswordRule {
    string name;
    int priority;
    function<bool(const string&)> test;
};

class RuleEngine {
    // Every rule by its name, for all the checkers.
    static map<string, PasswordRule>& rules() {
        static map<string, PasswordRule> all;
        return all;
    }

public:
    void add(const PasswordRule& rule) { rules()[rule.name] = rule; }

    string firstFailure(const string& password) const {
        vector<PasswordRule> sorted;
        for (const auto& entry : rules()) sorted.push_back(entry.second);
        sort(sorted.begin(), sorted.end(),
             [](const PasswordRule& a, const PasswordRule& b) { return a.priority < b.priority; });
        for (const auto& rule : sorted)
            if (!rule.test(password)) return rule.name;
        return "";
    }
};

class PasswordChecker {
    // TODO: name every problem, and let each checker have its own least
    RuleEngine engine;

public:
    explicit PasswordChecker(int least) {
        engine.add({"short", 1, [least](const string& p) { return (int)p.size() >= least; }});
        engine.add({"no-digit", 2, [](const string& p) {
            return any_of(p.begin(), p.end(), [](char c) { return c >= '0' && c <= '9'; });
        }});
    }

    vector<string> problems(const string& password) const {
        string failure = engine.firstFailure(password);
        if (failure.empty()) return {};
        return {failure};
    }

    bool isGood(const string& password) const { return engine.firstFailure(password).empty(); }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<PasswordChecker>> pages;
    while (q--) {
        string command, name, word;
        cin >> command >> name >> word;
        if (command == "page") pages[name] = make_shared<PasswordChecker>(stoi(word));
        else if (command == "good") cout << (pages[name]->isGood(word) ? "yes" : "no") << "\n";
        else {
            auto found = pages[name]->problems(word);
            for (size_t i = 0; i < found.size(); i++) cout << (i ? " " : "") << found[i];
            cout << (found.empty() ? "-\n" : "\n");
            found.push_back("seen");
        }
    }
}
