#include <bits/stdc++.h>
using namespace std;

class Students {
public:
    map<int, int> classes;
    int classOf(int roll) const { return classes.count(roll) ? classes.at(roll) : 0; }
};

class Fees {
public:
    map<int, int> dues;
    int due(int roll) const { return dues.count(roll) ? dues.at(roll) : 0; }
};

class Seating {
    set<int> empty;
    map<int, int> taken;

public:
    explicit Seating(int size) {
        for (int seat = 1; seat <= size; seat++) empty.insert(seat);
    }

    int seatOf(int roll) const { return taken.count(roll) ? taken.at(roll) : 0; }
    int free() const { return (int)empty.size(); }
    int give(int roll) {
        int seat = *empty.begin();
        empty.erase(seat);
        taken[roll] = seat;
        cout << "give " << roll << " " << seat << "\n";
        return seat;
    }

    void giveBack(int roll) {
        int seat = taken.at(roll);
        taken.erase(roll);
        empty.insert(seat);
        cout << "back " << roll << " " << seat << "\n";
    }
};

class Papers {
public:
    string paperFor(int klass, int seat) const { return to_string(klass) + "abc"[seat % 3]; }
};

class ExamDesk {
public:
    ExamDesk(Students& students, Fees& fees, Seating& seating, Papers& papers) {} // TODO
    string arrive(int roll) { return ""; }
    bool arriveGroup(const vector<int>& rolls) { return false; }
    bool leave(int roll) { return false; }
};

// ---- The program around your classes. ----
struct ExamDay {
    Students students;
    Fees fees;
    Seating seating;
    Papers papers;
    ExamDesk a, b;
    explicit ExamDay(int size)
        : seating(size), a(students, fees, seating, papers), b(students, fees, seating, papers) {}
};

int main() {
    int q;
    cin >> q;
    unique_ptr<ExamDay> day;
    while (q--) {
        string row, command, name, word;
        getline(cin >> ws, row);
        istringstream in(row);
        in >> command;
        if (command == "arrive" || command == "group" || command == "leave") in >> name;
        vector<int> n;
        for (int x; in >> x;) n.push_back(x);
        if (command == "hall") {
            day = make_unique<ExamDay>(n[0]);
        } else if (command == "student") {
            day->students.classes[n[0]] = n[1];
        } else if (command == "owes") {
            day->fees.dues[n[0]] = n[1];
        } else if (command == "office") {
            Seating& s = day->seating;
            if (day->students.classOf(n[0]) && !s.seatOf(n[0]) && s.free()) s.give(n[0]);
        } else if (command == "free") {
            cout << day->seating.free() << "\n";
        } else {
            ExamDesk& desk = name == "a" ? day->a : day->b;
            if (command == "arrive") word = desk.arrive(n[0]);
            else if (command == "group") word = desk.arriveGroup(n) ? "seated" : "refused";
            else word = desk.leave(n[0]) ? "left" : "refused";
            cout << word << "\n";
        }
    }
}
