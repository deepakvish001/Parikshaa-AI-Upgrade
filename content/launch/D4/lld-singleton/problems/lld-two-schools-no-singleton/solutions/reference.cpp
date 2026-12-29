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
    int enrol(const string& name, int fee) {
        if (has(name)) return 0;
        dues.push_back({name, fee});
        return ++lastRoll;
    }
    bool has(const string& name) const { return place(name) >= 0; }
    void remove(const string& name) { dues.erase(dues.begin() + place(name)); }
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
    shared_ptr<Book> book;
    int fee;

public:
    Admissions(shared_ptr<Book> book, int fee) : book(move(book)), fee(fee) {}
    int admit(const string& name) { return book->enrol(name, fee); }
};

class FeeDesk {
    shared_ptr<Book> book;
    int sum = 0;

public:
    explicit FeeDesk(shared_ptr<Book> book) : book(move(book)) {}
    int pay(const string& name, int amount) {
        if (amount > book->due(name)) return 0;
        book->lowerDue(name, amount);
        sum += amount;
        return book->nextReceipt();
    }
    int taken() const { return sum; }
};

class Report {
    shared_ptr<Book> book;

public:
    explicit Report(shared_ptr<Book> book) : book(move(book)) {}
    vector<string> owing() const { return book->owing(); }
    int totalDue() const {
        int sum = 0;
        for (const auto& name : owing()) sum += book->due(name);
        return sum;
    }
};

class School {
    shared_ptr<Book> records = make_shared<Book>();
    shared_ptr<Admissions> entry;
    shared_ptr<Report> summary = make_shared<Report>(records);
    map<int, shared_ptr<FeeDesk>> desks;

public:
    explicit School(int fee) : entry(make_shared<Admissions>(records, fee)) {}
    shared_ptr<Book> book() const { return records; }
    shared_ptr<Admissions> admissions() { return entry; }
    shared_ptr<FeeDesk> feeDesk(int number) {
        auto& desk = desks[number];
        if (!desk) desk = make_shared<FeeDesk>(records);
        return desk;
    }
    shared_ptr<Report> report() { return summary; }
    int transfer(const string& name, School& other) {
        if (!records->has(name) || records->due(name) > 0 || other.records->has(name)) return 0;
        records->remove(name);
        return other.entry->admit(name);
    }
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
