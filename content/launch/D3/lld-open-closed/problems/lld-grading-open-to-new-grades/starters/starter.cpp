#include <bits/stdc++.h>
using namespace std;

struct Grade {
    virtual ~Grade() = default;
    virtual string name() const = 0;
    virtual bool fits(int marks) const = 0;
};

class AtLeast : public Grade {
public:
    AtLeast(string name, int least) {} // TODO
    string name() const override { return ""; }
    bool fits(int marks) const override { return false; }
};

class GradePolicy {
public:
    void addGrade(shared_ptr<Grade> grade) {} // there is no place for it yet
    string gradeOf(int marks) const {
        if (marks >= 75) return "a";
        if (marks >= 60) return "b";
        if (marks >= 40) return "c";
        return "f";
    }

    vector<string> names() const { return {"a", "b", "c"}; }
};

// ---- The program around your classes. ----
class Between : public Grade {
    string label;
    int low, high;

public:
    Between(string name, int low, int high) : label(move(name)), low(low), high(high) {}
    string name() const override { return label; }
    bool fits(int marks) const override { return low <= marks && marks <= high; }
};

int main() {
    int q;
    cin >> q;
    GradePolicy policy;
    while (q--) {
        string command, name;
        int a, b;
        cin >> command;
        if (command == "new") policy = GradePolicy();
        else if (command == "atleast") { cin >> name >> a; policy.addGrade(make_shared<AtLeast>(name, a)); }
        else if (command == "between") { cin >> name >> a >> b; policy.addGrade(make_shared<Between>(name, a, b)); }
        else if (command == "grade") { cin >> a; cout << policy.gradeOf(a) << "\n"; }
        else {
            string row;
            for (const string& each : policy.names()) row += (row.empty() ? "" : " ") + each;
            cout << row << "\n";
        }
    }
}
