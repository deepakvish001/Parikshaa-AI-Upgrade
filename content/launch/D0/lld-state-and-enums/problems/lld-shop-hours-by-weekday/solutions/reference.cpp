#include <bits/stdc++.h>
using namespace std;

class Day {
    int number;
    string label;
    int from, to;
    Day(int number, string label, int from, int to) : number(number), label(move(label)), from(from), to(to) {}

public:
    static const vector<Day>& all() {
        static const vector<Day> days = {
            Day(0, "MON", 9, 20), Day(1, "TUE", 9, 20), Day(2, "WED", 9, 14), Day(3, "THU", 9, 20),
            Day(4, "FRI", 9, 21), Day(5, "SAT", 10, 22), Day(6, "SUN", 0, 0)};
        return days;
    }
    string name() const { return label; }
    int opens() const { return from; }
    int closes() const { return to; }
    int hoursOpen() const { return to - from; }
    bool isOpenAt(int hour) const { return from <= hour && hour < to; }
    const Day& next() const { return all()[(number + 1) % all().size()]; }
};

class Shop {
    set<string> holidays;

    bool worksOn(const Day& day) const { return holidays.find(day.name()) == holidays.end(); }

public:
    void holiday(const Day& day) { holidays.insert(day.name()); }
    bool isOpen(const Day& day, int hour) const { return worksOn(day) && day.isOpenAt(hour); }
    int hoursAWeek() const {
        int sum = 0;
        for (const Day& day : Day::all()) if (worksOn(day)) sum += day.hoursOpen();
        return sum;
    }
    int waitFrom(const Day& start, int hour) const {
        const Day* day = &start;
        for (int wait = 0; wait < 8 * 24; wait++) {
            if (isOpen(*day, hour)) return wait;
            hour++;
            if (hour == 24) {
                day = &day->next();
                hour = 0;
            }
        }
        return -1;
    }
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
