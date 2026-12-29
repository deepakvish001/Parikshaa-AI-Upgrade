#include <bits/stdc++.h>
using namespace std;

struct Student {
    string name;
    int maths, science, age;
    int marks(const string& subject) const {
        if (subject == "maths") return maths;
        return subject == "science" ? science : maths + science;
    }
};

struct Rule {
    virtual ~Rule() = default;
    virtual int compare(const Student& a, const Student& b) const = 0;
};

class HigherMarks : public Rule {
    string subject;

public:
    explicit HigherMarks(const string& subject) : subject(subject) {}
    int compare(const Student& a, const Student& b) const override { return b.marks(subject) - a.marks(subject); }
};

class ByName : public Rule {
public:
    int compare(const Student& a, const Student& b) const override { return a.name.compare(b.name); }
};

class Reversed : public Rule {
    shared_ptr<Rule> rule;

public:
    explicit Reversed(shared_ptr<Rule> rule) : rule(move(rule)) {}
    int compare(const Student& a, const Student& b) const override { return rule->compare(b, a); }
};

class InOrder : public Rule {
    vector<shared_ptr<Rule>> rules;

public:
    explicit InOrder(const vector<shared_ptr<Rule>>& rules) : rules(rules) {}
    int compare(const Student& a, const Student& b) const override {
        for (const auto& rule : rules) {
            int answer = rule->compare(a, b);
            if (answer != 0) return answer;
        }
        return 0;
    }
};

class MeritList {
    shared_ptr<Rule> rule;
    vector<Student> students;

public:
    explicit MeritList(shared_ptr<Rule> rule) : rule(move(rule)) {}
    void add(const Student& student) { students.push_back(student); }
    void setRule(shared_ptr<Rule> other) { rule = move(other); }
    vector<string> names() const {
        vector<Student> placed = students;
        stable_sort(placed.begin(), placed.end(),
                    [&](const Student& a, const Student& b) { return rule->compare(a, b) < 0; });
        vector<string> names;
        for (const auto& s : placed) names.push_back(s.name);
        return names;
    }
    int rank(const string& name) const {
        for (const auto& me : students) {
            if (me.name != name) continue;
            int before = 0;
            for (const auto& s : students) before += rule->compare(s, me) < 0;
            return before + 1;
        }
        return 0;
    }
};

// ---- The program around your classes. ----
class Younger : public Rule {
public:
    int compare(const Student& a, const Student& b) const override { return a.age - b.age; }
};

int main() {
    int q;
    cin >> q;
    vector<shared_ptr<Rule>> parts;
    MeritList merit(make_shared<InOrder>(parts));
    while (q--) {
        string name, word;
        int a, b, c;
        cin >> name;
        if (name == "add") { cin >> word >> a >> b >> c; merit.add(Student{word, a, b, c}); }
        else if (name == "marks") { cin >> word; parts.push_back(make_shared<HigherMarks>(word)); }
        else if (name == "byname") parts.push_back(make_shared<ByName>());
        else if (name == "younger") parts.push_back(make_shared<Younger>());
        else if (name == "flip") parts.back() = make_shared<Reversed>(parts.back());
        else if (name == "pack") parts = {make_shared<InOrder>(parts)};
        else if (name == "clear") parts.clear();
        else if (name == "use") merit.setRule(make_shared<InOrder>(parts));
        else if (name == "rank") { cin >> word; cout << merit.rank(word) << "\n"; }
        else {
            string text;
            for (const string& s : merit.names()) text += (text.empty() ? "" : " ") + s;
            cout << (text.empty() ? "-" : text) << "\n";
        }
    }
}
