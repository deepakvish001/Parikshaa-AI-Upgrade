#include <bits/stdc++.h>
using namespace std;

struct Way {
    virtual ~Way() = default;
    virtual bool deliver(const string& text) = 0;
};

class Student {
    string who;
    map<string, int> marks;

public:
    explicit Student(string name) : who(move(name)) {}
    const string& name() const { return who; }
    void addMark(const string& subject, int mark) { marks[subject] = mark; }
    int average() const {
        int sum = 0;
        for (const auto& [subject, mark] : marks) sum += mark;
        return marks.empty() ? 0 : sum / (int)marks.size();
    }
    bool passed() const {
        for (const auto& [subject, mark] : marks) if (mark < 35) return false;
        return !marks.empty();
    }
};

class ResultOffice {
    vector<shared_ptr<Way>> ways;

public:
    void addWay(shared_ptr<Way> way) { ways.push_back(move(way)); }
    int send(const Student& student) {
        string text = student.name() + " " + to_string(student.average()) + " " + (student.passed() ? "pass" : "fail");
        int delivered = 0;
        for (auto& way : ways) if (way->deliver(text)) delivered++;
        return delivered;
    }
};

// ---- The program around your classes. ----
class LimitedWay : public Way {
    string kind;
    int left;

public:
    LimitedWay(string kind, int limit) : kind(move(kind)), left(limit) {}
    bool deliver(const string& text) override {
        if (left == 0) return false;
        left--;
        cout << kind << ": " << text << "\n";
        return true;
    }
};

int main() {
    int q, value;
    cin >> q;
    map<string, ResultOffice> offices;
    map<string, Student> students;
    while (q--) {
        string name, first, word;
        cin >> name >> first;
        if (name == "way") {
            cin >> word >> value;
            offices[first].addWay(make_shared<LimitedWay>(word, value));
            continue;
        }
        string who = first;
        if (name == "send") cin >> who;
        Student& student = students.try_emplace(who, who).first->second;
        if (name == "mark") { cin >> word >> value; student.addMark(word, value); }
        else if (name == "average") cout << student.average() << "\n";
        else {
            int sent = offices[first].send(student);
            cout << "sent " << sent << "\n";
        }
    }
}
