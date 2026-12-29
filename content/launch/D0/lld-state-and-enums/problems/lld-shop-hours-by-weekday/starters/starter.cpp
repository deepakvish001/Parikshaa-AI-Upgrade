#include <bits/stdc++.h>
using namespace std;

class Day {
    string label;
    explicit Day(string label) : label(label) {} // TODO: give each day its hours

public:
    static const vector<Day>& all() {
        static const vector<Day> days = {Day("MON"), Day("TUE"), Day("WED"), Day("THU"), Day("FRI"), Day("SAT"), Day("SUN")};
        return days;
    }

    string name() const { return label; }
    int opens() const { return 0; }
    int closes() const { return 0; }
    int hoursOpen() const { return 0; }
    bool isOpenAt(int hour) const { return false; }
    const Day& next() const { return *this; }
};

class Shop {
public:
    void holiday(const Day& day) {}
    bool isOpen(const Day& day, int hour) const { return false; }
    int hoursAWeek() const { return 0; }
    int waitFrom(const Day& day, int hour) const { return 0; }
};

// ---- The program around your classes. ----
const Day& dayNamed(const string& name) {
    for (const Day& day : Day::all()) if (day.name() == name) return day;
    throw invalid_argument("no such day");
}

int main() {
    map<string, Shop> shops;
    int q;
    cin >> q;
    while (q--) {
        string command, name, day;
        int hour;
        cin >> command >> name;
        if (command == "day") {
            const Day& d = dayNamed(name);
            cout << d.opens() << " " << d.closes() << " " << d.hoursOpen() << " " << d.next().name() << "\n";
        } else if (command == "new") shops[name] = Shop();
        else if (command == "holiday") { cin >> day; shops[name].holiday(dayNamed(day)); }
        else if (command == "week") cout << shops[name].hoursAWeek() << "\n";
        else if (command == "open") { cin >> day >> hour; cout << (shops[name].isOpen(dayNamed(day), hour) ? "yes" : "no") << "\n"; }
        else { cin >> day >> hour; cout << shops[name].waitFrom(dayNamed(day), hour) << "\n"; }
    }
}
