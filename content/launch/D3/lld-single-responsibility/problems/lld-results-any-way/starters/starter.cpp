#include <bits/stdc++.h>
using namespace std;

struct Way {
    virtual ~Way() = default;
    virtual bool deliver(const string& text) = 0;
};

// The old classes: the student writes and sends the SMS, the office has one phone.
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

    bool sendSms(Way& phone) const {
        return phone.deliver(who + " " + to_string(average()) + " " + (passed() ? "pass" : "fail"));
    }
};

class ResultOffice {
    shared_ptr<Way> phone;

public:
    void addWay(shared_ptr<Way> way) { phone = move(way); } // TODO: there may be many ways now
    int send(const Student& student) {
        if (!phone) return 0;
        return student.sendSms(*phone) ? 1 : 0;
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
