#include <bits/stdc++.h>
using namespace std;

struct Repeat {
    virtual ~Repeat() = default;
    virtual vector<int> days(int first) = 0;
};

class Once : public Repeat {
public:
    vector<int> days(int first) override { return {first}; }
};

class Every : public Repeat {
    int gap, times;

public:
    Every(int gap, int times) : gap(gap), times(times) {}
    vector<int> days(int first) override {
        vector<int> out;
        for (int i = 0; i < times; i++) out.push_back(first + i * gap);
        return out;
    }
};

struct Entry {
    int start, end, number;
};

class Room {
    map<int, vector<Entry>> calendar;

public:
    vector<Entry> entries(int day) const {
        auto it = calendar.find(day);
        return it == calendar.end() ? vector<Entry>{} : it->second;
    }
    bool isFree(int day, int start, int end) const {
        for (const Entry& e : entries(day))
            if (start < e.end && e.start < end) return false;
        return true;
    }
    void put(int day, Entry entry) {
        auto& list = calendar[day];
        list.push_back(entry);
        sort(list.begin(), list.end(), [](const Entry& a, const Entry& b) { return a.start < b.start; });
    }
    void drop(int day, int number) {
        auto& list = calendar[day];
        list.erase(remove_if(list.begin(), list.end(), [&](const Entry& e) { return e.number == number; }), list.end());
    }
};

struct Booking {
    shared_ptr<Room> room;
    set<int> days;
};

class RoomBooker {
    map<string, shared_ptr<Room>> rooms;
    vector<string> order;
    map<int, Booking> bookings;

public:
    bool addRoom(const string& room) {
        if (rooms.count(room)) return false;
        rooms[room] = make_shared<Room>();
        order.push_back(room);
        return true;
    }
    int book(const string& room, Repeat& repeat, int first, int start, int end) {
        if (!rooms.count(room)) return 0;
        auto place = rooms[room];
        vector<int> days = repeat.days(first);
        for (int day : days)
            if (!place->isFree(day, start, end)) return 0;
        int number = (int)bookings.size() + 1;
        for (int day : days) place->put(day, {start, end, number});
        bookings[number] = {place, set<int>(days.begin(), days.end())};
        return number;
    }
    bool skipDay(int number, int day) {
        auto it = bookings.find(number);
        if (it == bookings.end() || !it->second.days.erase(day)) return false;
        it->second.room->drop(day, number);
        return true;
    }
    int cancel(int number) {
        auto it = bookings.find(number);
        if (it == bookings.end()) return 0;
        for (int day : it->second.days) it->second.room->drop(day, number);
        int gone = (int)it->second.days.size();
        it->second.days.clear();
        return gone;
    }
    vector<string> busy(const string& room, int day) const {
        vector<string> texts;
        auto it = rooms.find(room);
        if (it == rooms.end()) return texts;
        for (const Entry& e : it->second->entries(day))
            texts.push_back(to_string(e.start) + "-" + to_string(e.end) + "#" + to_string(e.number));
        return texts;
    }
    vector<string> free(int day, int start, int end) const {
        vector<string> names;
        for (const string& name : order)
            if (rooms.at(name)->isFree(day, start, end)) names.push_back(name);
        return names;
    }
};

// ---- The program around your classes. ----
class Rota : public Repeat {
public:
    vector<int> offsets;
    vector<int> days(int first) override {
        vector<int> out;
        for (int d : offsets) out.push_back(first + d);
        return out;
    }
};

string show(const vector<string>& list) {
    string text;
    for (const string& x : list) text += (text.empty() ? "" : " ") + x;
    return text.empty() ? "-" : text;
}

int main() {
    int q;
    cin >> q;
    RoomBooker desk;
    while (q--) {
        string name, room;
        int a, b, c;
        cin >> name;
        if (name == "room") { cin >> room; cout << (desk.addRoom(room) ? "yes" : "no"); }
        else if (name == "skip") { cin >> a >> b; cout << (desk.skipDay(a, b) ? "yes" : "no"); }
        else if (name == "cancel") { cin >> a; cout << desk.cancel(a); }
        else if (name == "busy") { cin >> room >> a; cout << show(desk.busy(room, a)); }
        else if (name == "free") { cin >> a >> b >> c; cout << show(desk.free(a, b, c)); }
        else {
            cin >> room >> a >> b >> c;
            unique_ptr<Repeat> repeat;
            if (name == "once") repeat = make_unique<Once>();
            else if (name == "every") {
                int gap, times;
                cin >> gap >> times;
                repeat = make_unique<Every>(gap, times);
            } else {
                int k;
                cin >> k;
                auto rota = make_unique<Rota>();
                rota->offsets.resize(k);
                for (int& d : rota->offsets) cin >> d;
                repeat = move(rota);
            }
            cout << desk.book(room, *repeat, a, b, c);
        }
        cout << "\n";
    }
}
