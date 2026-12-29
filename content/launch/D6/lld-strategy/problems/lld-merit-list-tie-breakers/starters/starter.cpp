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
public:
    explicit HigherMarks(const string& subject) {} // TODO
    int compare(const Student& a, const Student& b) const override { return 0; }
};

class ByName : public Rule {
public:
    int compare(const Student& a, const Student& b) const override { return 0; }
};

class Reversed : public Rule {
public:
    explicit Reversed(shared_ptr<Rule> rule) {}
    int compare(const Student& a, const Student& b) const override { return 0; }
};

class InOrder : public Rule {
public:
    explicit InOrder(const vector<shared_ptr<Rule>>& rules) {}
    int compare(const Student& a, const Student& b) const override { return 0; }
};

class MeritList {
public:
    explicit MeritList(shared_ptr<Rule> rule) {}
    void add(const Student& student) {}
    void setRule(shared_ptr<Rule> rule) {}
    vector<string> names() const { return {}; }
    int rank(const string& name) const { return 0; }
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
