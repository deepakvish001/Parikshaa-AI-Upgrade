#include <bits/stdc++.h>
using namespace std;

class Book {
    vector<pair<string, int>> dues;
    int lastRoll = 0, lastReceipt = 0;

    int place(const string& name) const {
        for (size_t i = 0; i < dues.size(); i++) if (dues[i].first == name) return (int)i;
        return -1;
    }

public:
    static shared_ptr<Book> getInstance() {
        static shared_ptr<Book> one = make_shared<Book>();
        return one;
    }

    int enrol(const string& name, int fee) {
        if (place(name) >= 0) return 0;
        dues.push_back({name, fee});
        return ++lastRoll;
    }

    int due(const string& name) const {
        int i = place(name);
        return i < 0 ? 0 : dues[i].second;
    }

    void lowerDue(const string& name, int amount) { dues[place(name)].second -= amount; }
    int nextReceipt() { return ++lastReceipt; }
    vector<string> owing() const {
        vector<string> names;
        for (const auto& d : dues) if (d.second > 0) names.push_back(d.first);
        return names;
    }
};

class Admissions {
    int fee;

public:
    Admissions(shared_ptr<Book> book, int fee) : fee(fee) {} // TODO: the book is not used yet
    int admit(const string& name) { return Book::getInstance()->enrol(name, fee); }
};

class FeeDesk {
    int sum = 0;

public:
    explicit FeeDesk(shared_ptr<Book> book) {}
    int pay(const string& name, int amount) {
        if (amount > Book::getInstance()->due(name)) return 0;
        Book::getInstance()->lowerDue(name, amount);
        sum += amount;
        return Book::getInstance()->nextReceipt();
    }

    int taken() const { return sum; }
};

class Report {
public:
    explicit Report(shared_ptr<Book> book) {}
    vector<string> owing() const { return Book::getInstance()->owing(); }
    int totalDue() const {
        int sum = 0;
        for (const auto& name : owing()) sum += Book::getInstance()->due(name);
        return sum;
    }
};

class School {
    int fee;

public:
    explicit School(int fee) : fee(fee) {}
    shared_ptr<Book> book() const { return Book::getInstance(); }
    shared_ptr<Admissions> admissions() { return make_shared<Admissions>(book(), fee); }
    shared_ptr<FeeDesk> feeDesk(int number) { return make_shared<FeeDesk>(book()); }
    shared_ptr<Report> report() { return make_shared<Report>(book()); }
    int transfer(const string& name, School& other) { return 0; }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<School>> schools;
    while (q--) {
        string name, s, who, t;
        int n, amount;
        cin >> name >> s;
        if (name == "school") { cin >> n; schools[s] = make_shared<School>(n); continue; }
        School& school = *schools[s];
        if (name == "admit") { cin >> who; cout << school.admissions()->admit(who); }
        else if (name == "pay") { cin >> n >> who >> amount; cout << school.feeDesk(n)->pay(who, amount); }
        else if (name == "visitor") { cin >> who >> amount; cout << FeeDesk(school.book()).pay(who, amount); }
        else if (name == "taken") { cin >> n; cout << school.feeDesk(n)->taken(); }
        else if (name == "owing") {
            auto names = school.report()->owing();
            for (size_t i = 0; i < names.size(); i++) cout << (i ? " " : "") << names[i];
            if (names.empty()) cout << "-";
        }
        else if (name == "total") cout << school.report()->totalDue();
        else { cin >> who >> t; cout << school.transfer(who, *schools[t]); }
        cout << "\n";
    }
}
