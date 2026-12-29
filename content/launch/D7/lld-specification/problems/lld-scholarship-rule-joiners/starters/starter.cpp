#include <bits/stdc++.h>
using namespace std;

class Student {
    map<string, int> facts;

public:
    Student(int marks, int income, int distance)
        : facts{{"marks", marks}, {"income", income}, {"distance", distance}} {}
    int get(const string& field) const { return facts.at(field); }
};

struct Rule {
    virtual ~Rule() = default;
    virtual bool passes(const Student& student) const = 0;
};

class AtLeast : public Rule {
public:
    AtLeast(const string& field, int least) {} // TODO
    bool passes(const Student& student) const override { return false; }
};

class AllOf : public Rule {
public:
    AllOf(const vector<shared_ptr<Rule>>& rules) {}
    bool passes(const Student& student) const override { return false; }
};

class AnyOf : public Rule {
public:
    AnyOf(const vector<shared_ptr<Rule>>& rules) {}
    bool passes(const Student& student) const override { return false; }
};

class Not : public Rule {
public:
    Not(shared_ptr<Rule> rule) {}
    bool passes(const Student& student) const override { return false; }
};

// ---- The program around your classes. ----
class Below : public Rule {
    string name, field;
    int limit;
    vector<string>& asked;

public:
    Below(string name, string field, int limit, vector<string>& asked)
        : name(name), field(field), limit(limit), asked(asked) {}
    bool passes(const Student& student) const override {
        asked.push_back(name);
        return student.get(field) < limit;
    }
};

int main() {
    int q;
    cin >> q;
    Student student(0, 0, 0);
    map<string, shared_ptr<Rule>> rules;
    map<string, vector<shared_ptr<Rule>>> lists;
    vector<string> asked;
    while (q--) {
        string word, name, other;
        int n;
        cin >> word;
        if (word == "student") {
            int marks, income, distance;
            cin >> marks >> income >> distance;
            student = Student(marks, income, distance);
            continue;
        }
        cin >> name;
        if (word == "least") {
            cin >> other >> n;
            rules[name] = make_shared<AtLeast>(other, n);
        } else if (word == "below") {
            cin >> other >> n;
            rules[name] = make_shared<Below>(name, other, n, asked);
        } else if (word == "all" || word == "any") {
            auto& parts = lists[name];
            for (cin >> n; n > 0; n--) cin >> other, parts.push_back(rules[other]);
            if (word == "all") rules[name] = make_shared<AllOf>(parts);
            else rules[name] = make_shared<AnyOf>(parts);
        } else if (word == "not") {
            cin >> other;
            rules[name] = make_shared<Not>(rules[other]);
        } else if (word == "more") {
            cin >> other;
            lists[name].push_back(rules[other]);
        } else {
            asked.clear();
            cout << (rules[name]->passes(student) ? "yes" : "no");
            if (asked.empty()) asked.push_back("-");
            for (const auto& a : asked) cout << " " << a;
            cout << "\n";
        }
    }
}
