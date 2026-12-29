#include <bits/stdc++.h>
using namespace std;

struct Question {
    virtual ~Question() = default;
    virtual int pointsFor(const string& text) const = 0;
};

class OneChoice : public Question {
    int marks;
    string right;

public:
    OneChoice(int marks, const string& right) : marks(marks), right(right) {}
    int pointsFor(const string& text) const override { return text == right ? marks : 0; }
};

class NumberAnswer : public Question {
    int marks, low, high;

public:
    NumberAnswer(int marks, int low, int high) : marks(marks), low(low), high(high) {}
    int pointsFor(const string& text) const override {
        if (text.find_first_not_of("0123456789") != string::npos) return 0;
        int value = stoi(text);
        return low <= value && value <= high ? marks : 0;
    }
};

class ManyChoice : public Question {
    int marks;
    set<char> right;

public:
    ManyChoice(int marks, const string& right) : marks(marks), right(right.begin(), right.end()) {}
    int pointsFor(const string& text) const override {
        set<char> chosen(text.begin(), text.end());
        for (char c : chosen)
            if (!right.count(c)) return 0;
        return marks * (int)chosen.size() / (int)right.size();
    }
};

class Quiz {
    struct Entry {
        shared_ptr<Question> question;
        int penalty;
    };

    map<string, Entry> questions;
    map<string, map<string, string>> answers; // student -> id -> text

    int worth(const string& id, const string& text) const {
        const Entry& entry = questions.at(id);
        int points = entry.question->pointsFor(text);
        return points > 0 ? points : -entry.penalty;
    }

public:
    bool addQuestion(const string& id, shared_ptr<Question> question, int penalty) {
        return questions.insert({id, {move(question), penalty}}).second;
    }

    bool replaceQuestion(const string& id, shared_ptr<Question> question) {
        auto it = questions.find(id);
        if (it == questions.end()) return false;
        it->second.question = move(question);
        return true;
    }

    bool answer(const string& student, const string& id, const string& text) {
        if (!questions.count(id)) return false;
        answers[student][id] = text;
        return true;
    }

    bool clear(const string& student, const string& id) {
        auto it = answers.find(student);
        return it != answers.end() && it->second.erase(id) > 0;
    }

    int score(const string& student) const {
        auto it = answers.find(student);
        if (it == answers.end()) return 0;
        int sum = 0;
        for (const auto& [id, text] : it->second) sum += worth(id, text);
        return sum;
    }

    vector<string> ranking() const {
        vector<pair<int, string>> rows;
        for (const auto& entry : answers) rows.push_back({-score(entry.first), entry.first});
        sort(rows.begin(), rows.end());
        vector<string> names;
        for (const auto& row : rows) names.push_back(row.second);
        return names;
    }
};

// ---- The program around your classes. ----
class LengthAnswer : public Question {
    int marks, size;

public:
    LengthAnswer(int marks, int size) : marks(marks), size(size) {}
    int pointsFor(const string& text) const override { return (int)text.size() == size ? marks : 0; }
};

shared_ptr<Question> question() {
    string kind, right;
    int marks, a, b;
    cin >> kind >> marks;
    if (kind == "one") { cin >> right; return make_shared<OneChoice>(marks, right); }
    if (kind == "number") { cin >> a >> b; return make_shared<NumberAnswer>(marks, a, b); }
    if (kind == "many") { cin >> right; return make_shared<ManyChoice>(marks, right); }
    cin >> a;
    return make_shared<LengthAnswer>(marks, a);
}

int main() {
    int q;
    cin >> q;
    Quiz quiz;
    while (q--) {
        string name, a, b, text;
        int penalty;
        cin >> name;
        if (name == "new") quiz = Quiz();
        else if (name == "score") { cin >> a; cout << quiz.score(a) << "\n"; }
        else if (name == "ranking") {
            string row;
            for (const string& student : quiz.ranking()) row += (row.empty() ? "" : " ") + student;
            cout << (row.empty() ? "-" : row) << "\n";
        } else {
            bool done;
            cin >> a;
            if (name == "add") { cin >> penalty; done = quiz.addQuestion(a, question(), penalty); }
            else if (name == "replace") done = quiz.replaceQuestion(a, question());
            else if (name == "answer") { cin >> b >> text; done = quiz.answer(a, b, text); }
            else { cin >> b; done = quiz.clear(a, b); }
            cout << (done ? "yes\n" : "no\n");
        }
    }
}
