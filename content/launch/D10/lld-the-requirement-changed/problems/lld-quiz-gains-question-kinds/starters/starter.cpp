#include <bits/stdc++.h>
using namespace std;

struct Question {
    virtual ~Question() = default;
    virtual int pointsFor(const string& text) const = 0;
};

class OneChoice : public Question {
public:
    int marks;
    string right;
    OneChoice(int marks, const string& right) : marks(marks), right(right) {}
    int pointsFor(const string& text) const override { return 0; } // TODO: the marking still sits in Quiz::mark
};

class NumberAnswer : public Question {
public:
    int marks, low, high;
    NumberAnswer(int marks, int low, int high) : marks(marks), low(low), high(high) {}
    int pointsFor(const string& text) const override { return 0; }
};

class ManyChoice : public Question {
public:
    ManyChoice(int marks, const string& right) {} // new
    int pointsFor(const string& text) const override { return 0; }
};

class Quiz {
public:
    map<string, shared_ptr<Question>> questions;
    map<pair<string, string>, int> points; // student and id -> points of the last answer
    map<string, int> totals;               // student -> running total

    bool addQuestion(const string& id, shared_ptr<Question> question, int penalty) {
        if (questions.count(id)) return false;
        questions[id] = question; // new: the penalty
        return true;
    }

    bool replaceQuestion(const string& id, shared_ptr<Question> question) { return false; } // new

    int mark(const Question* question, const string& text) const {
        if (auto one = dynamic_cast<const OneChoice*>(question)) {
            return text == one->right ? one->marks : 0;
        }
        if (auto number = dynamic_cast<const NumberAnswer*>(question)) {
            for (char c : text) if (!isdigit((unsigned char)c)) return 0;
            int value = stoi(text);
            return number->low <= value && value <= number->high ? number->marks : 0;
        }
        return 0;
    }

    bool answer(const string& student, const string& id, const string& text) {
        if (!questions.count(id)) return false;
        int got = mark(questions[id].get(), text);
        int before = points[{student, id}];
        totals[student] += got - before;
        points[{student, id}] = got;
        return true;
    }

    bool clear(const string& student, const string& id) { return false; } // new

    int score(const string& student) const {
        auto it = totals.find(student);
        return it == totals.end() ? 0 : it->second;
    }

    vector<string> ranking() const {
        vector<string> names;
        for (const auto& entry : totals) names.push_back(entry.first);
        stable_sort(names.begin(), names.end(), [&](const string& a, const string& b) { return score(a) > score(b); });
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
