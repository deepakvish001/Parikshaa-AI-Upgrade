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
    string right;
    int marks, penalty;

public:
    ChoiceQuestion(string right, int marks, int penalty) : right(right), marks(marks), penalty(penalty) {}
    int check(const string& answer) const override { return answer == right ? marks : -penalty; }
};

class RangeQuestion : public Question {
    int low, high, marks;

public:
    RangeQuestion(int low, int high, int marks) : low(low), high(high), marks(marks) {}
    int check(const string& answer) const override {
        if (answer.empty() || answer.find_first_not_of("0123456789") != string::npos) return 0;
        int value = stoi(answer);
        return low <= value && value <= high ? marks : 0;
    }
};

struct Section {
    string name;
    int minutes;
    vector<string> ids;

    bool has(const string& id) const { return std::find(ids.begin(), ids.end(), id) != ids.end(); }
};

// One student's way through the sections.
class Sitting {
    const vector<Section>* sections;
    size_t at = 0;
    int began;

public:
    map<string, string> answers;

    Sitting(const vector<Section>& sections, int now) : sections(&sections), began(now) {}
    int beganAt() const { return began; }
    // The open section, or nullptr when finished.
    const Section* section(int now) {
        while (at < sections->size() && now >= began + (*sections)[at].minutes) began += (*sections)[at++].minutes;
        return at < sections->size() ? &(*sections)[at] : nullptr;
    }
    void leave(int now) {
        at++;
        began = now;
    }
};

class Exam {
    const Clock& clock;
    vector<Section> sections;
    map<string, shared_ptr<Question>> questions;
    map<string, Sitting> sittings;

    Section* named(const string& name) {
        for (auto& s : sections)
            if (s.name == name) return &s;
        return nullptr;
    }
    const Section* sectionOf(const string& student) {
        auto it = sittings.find(student);
        return it == sittings.end() ? nullptr : it->second.section(clock.now());
    }
    int marksIn(const Section& section, const map<string, string>& answers) const {
        int sum = 0;
        for (auto& id : section.ids) {
            auto it = answers.find(id);
            if (it != answers.end()) sum += questions.at(id)->check(it->second);
        }
        return max(0, sum);
    }

public:
    explicit Exam(const Clock& clock) : clock(clock) {}
    bool addSection(const string& name, int minutes) {
        if (!sittings.empty() || named(name)) return false;
        sections.push_back({name, minutes, {}});
        return true;
    }
    bool addQuestion(const string& section, const string& id, shared_ptr<Question> question) {
        Section* home = named(section);
        if (!sittings.empty() || !home || questions.count(id)) return false;
        home->ids.push_back(id);
        questions[id] = question;
        return true;
    }
    bool start(const string& student) {
        if (sections.empty()) return false;
        return sittings.emplace(student, Sitting(sections, clock.now())).second;
    }
    bool answer(const string& student, const string& id, const string& text) {
        const Section* section = sectionOf(student);
        if (!section || !section->has(id)) return false;
        sittings.at(student).answers[id] = text;
        return true;
    }
    bool next(const string& student) {
        if (!sectionOf(student)) return false;
        sittings.at(student).leave(clock.now());
        return true;
    }
    bool replaceQuestion(const string& id, shared_ptr<Question> question) {
        if (!questions.count(id)) return false;
        questions[id] = question;
        return true;
    }
    string openSection(const string& student) {
        if (!sittings.count(student)) return "absent";
        const Section* section = sectionOf(student);
        return section ? section->name : "done";
    }
    int minutesLeft(const string& student) {
        const Section* section = sectionOf(student);
        return section ? sittings.at(student).beganAt() + section->minutes - clock.now() : 0;
    }
    vector<int> report(const string& student) {
        vector<int> marks;
        if (openSection(student) != "done") return marks;
        for (auto& s : sections) marks.push_back(marksIn(s, sittings.at(student).answers));
        marks.push_back(accumulate(marks.begin(), marks.end(), 0));
        return marks;
    }
    vector<string> ranking() {
        vector<tuple<int, int, string>> done;
        for (auto& [student, sitting] : sittings)
            if (!sectionOf(student)) done.emplace_back(-report(student).back(), sitting.beganAt(), student);
        sort(done.begin(), done.end());
        vector<string> names;
        for (auto& each : done) names.push_back(get<2>(each));
        return names;
    }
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
