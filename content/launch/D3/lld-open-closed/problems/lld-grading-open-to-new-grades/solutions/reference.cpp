#include <bits/stdc++.h>
using namespace std;

struct Grade {
    virtual ~Grade() = default;
    virtual string name() const = 0;
    virtual bool fits(int marks) const = 0;
};

class AtLeast : public Grade {
    string label;
    int least;

public:
    AtLeast(string name, int least) : label(move(name)), least(least) {}
    string name() const override { return label; }
    bool fits(int marks) const override { return marks >= least; }
};

class GradePolicy {
    vector<shared_ptr<Grade>> grades; // the first to ask stands last

public:
    GradePolicy() {
        addGrade(make_shared<AtLeast>("c", 40));
        addGrade(make_shared<AtLeast>("b", 60));
        addGrade(make_shared<AtLeast>("a", 75));
    }
    void addGrade(shared_ptr<Grade> grade) { grades.push_back(move(grade)); }
    string gradeOf(int marks) const {
        for (auto it = grades.rbegin(); it != grades.rend(); ++it) {
            if ((*it)->fits(marks)) return (*it)->name();
        }
        return "f";
    }
    vector<string> names() const {
        vector<string> names;
        for (auto it = grades.rbegin(); it != grades.rend(); ++it) names.push_back((*it)->name());
        return names;
    }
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
