#include <bits/stdc++.h>
using namespace std;

struct Rule {
    virtual ~Rule() = default;
    virtual string refuse(const string& name) const = 0;
};

class Club {
    vector<string> names;
    vector<shared_ptr<Rule>> rules;

    string refusal(const string& name) const {
        if (name.size() < 3) return "short";
        if (find(names.begin(), names.end(), name) != names.end()) return "taken";
        for (const auto& rule : rules) {
            string word = rule->refuse(name);
            if (!word.empty()) return word;
        }
        return "";
    }

    string join(const string& name, const string& own) {
        string word = refusal(name);
        if (word.empty()) word = own;
        if (!word.empty()) return word;
        names.push_back(name);
        return "ok";
    }

public:
    void addRule(shared_ptr<Rule> rule) { rules.push_back(move(rule)); }
    string player(const string& name, int age) { return join(name, age < 12 ? "young" : ""); }
    string coach(const string& name, int years) { return join(name, years < 2 ? "fresh" : ""); }
    string guest(const string& name, int days) { return join(name, days > 7 ? "long" : ""); }
    vector<string> members() const { return names; }
};

// ---- The program around your classes. ----
class Blocked : public Rule {
    string blocked;

public:
    explicit Blocked(string name) : blocked(move(name)) {}
    string refuse(const string& name) const override { return name == blocked ? "blocked" : ""; }
};

struct NoDigits : Rule {
    string refuse(const string& name) const override {
        return name.find_first_of("0123456789") != string::npos ? "digits" : "";
    }
};

int main() {
    int q;
    cin >> q;
    Club club;
    while (q--) {
        string what, name;
        int number;
        cin >> what;
        if (what == "new") club = Club();
        else if (what == "block") { cin >> name; club.addRule(make_shared<Blocked>(name)); }
        else if (what == "nodigits") club.addRule(make_shared<NoDigits>());
        else if (what == "members") {
            string line;
            for (const string& m : club.members()) line += (line.empty() ? "" : " ") + m;
            cout << (line.empty() ? "-" : line) << "\n";
        } else {
            cin >> name >> number;
            cout << (what == "player" ? club.player(name, number)
                     : what == "coach" ? club.coach(name, number)
                                       : club.guest(name, number)) << "\n";
        }
    }
}
