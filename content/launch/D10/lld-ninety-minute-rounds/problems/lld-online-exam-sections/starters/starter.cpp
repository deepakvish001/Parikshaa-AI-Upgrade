#include <bits/stdc++.h>
using namespace std;

struct Clock {
    virtual ~Clock() = default;
    virtual int now() const = 0;
};

struct Question {
    virtual ~Question() = default;
    virtual int check(const string& answer) const = 0;
};

class ChoiceQuestion : public Question {
public:
    ChoiceQuestion(string right, int marks, int penalty) {} // TODO
    int check(const string& answer) const override { return 0; }
};

class RangeQuestion : public Question {
public:
    RangeQuestion(int low, int high, int marks) {}
    int check(const string& answer) const override { return 0; }
};

class Exam {
public:
    explicit Exam(const Clock& clock) {}
    bool addSection(const string& name, int minutes) { return false; }
    bool addQuestion(const string& section, const string& id, shared_ptr<Question> question) { return false; }
    bool start(const string& student) { return false; }
    bool answer(const string& student, const string& id, const string& text) { return false; }
    bool next(const string& student) { return false; }
    bool replaceQuestion(const string& id, shared_ptr<Question> question) { return false; }
    string openSection(const string& student) { return ""; }
    int minutesLeft(const string& student) { return 0; }
    vector<int> report(const string& student) { return {}; }
    vector<string> ranking() { return {}; }
};

// ---- The program around your classes. ----
struct HandClock : Clock {
    int minute = 0;
    int now() const override { return minute; }
};

class Essay : public Question {
    int most;

public:
    explicit Essay(int most) : most(most) {}
    int check(const string& answer) const override { return min(most, (int)answer.size()); }
};

shared_ptr<Question> readQuestion() {
    string kind, right;
    int a, b, c;
    cin >> kind;
    if (kind == "choice") {
        cin >> right >> a >> b;
        return make_shared<ChoiceQuestion>(right, a, b);
    }

    cin >> a;
    if (kind == "essay") return make_shared<Essay>(a);
    cin >> b >> c;
    return make_shared<RangeQuestion>(a, b, c);
}

template <class T>
void show(const vector<T>& list) {
    for (size_t i = 0; i < list.size(); i++) cout << (i ? " " : "") << list[i];
    cout << (list.empty() ? "-\n" : "\n");
}

int main() {
    int q, minutes;
    cin >> q;
    HandClock clock;
    map<string, unique_ptr<Exam>> exams;
    exams["main"] = make_unique<Exam>(clock);
    Exam* e = exams["main"].get();
    while (q--) {
        string name, a, b, c;
        cin >> name;
        if (name == "ranking") { show(e->ranking()); continue; }
        cin >> a;
        bool ok = false;
        if (name == "exam") {
            if (!exams.count(a)) exams[a] = make_unique<Exam>(clock);
            e = exams[a].get();
            continue;
        }
        if (name == "pass") { clock.minute += stoi(a); continue; }
        if (name == "report") { show(e->report(a)); continue; }
        if (name == "where") {
            string section = e->openSection(a);
            cout << section << " " << e->minutesLeft(a) << "\n";
            continue;
        }
        if (name == "section") { cin >> minutes; ok = e->addSection(a, minutes); }
        else if (name == "add") { cin >> b; ok = e->addQuestion(a, b, readQuestion()); }
        else if (name == "replace") ok = e->replaceQuestion(a, readQuestion());
        else if (name == "start") ok = e->start(a);
        else if (name == "answer") { cin >> b >> c; ok = e->answer(a, b, c); }
        else ok = e->next(a);
        cout << (ok ? "yes" : "no") << "\n";
    }
}
