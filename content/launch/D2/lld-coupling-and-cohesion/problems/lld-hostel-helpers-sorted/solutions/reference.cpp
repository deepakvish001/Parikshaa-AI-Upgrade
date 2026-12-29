#include <bits/stdc++.h>
using namespace std;

class RoomPlan {
    int perFloor;
    int floorOf(int room) const { return (room - 1) / perFloor; }

public:
    explicit RoomPlan(int perFloor) : perFloor(perFloor) {}
    string label(int room) const {
        return to_string(floorOf(room)) + "-" + to_string((room - 1) % perFloor + 1);
    }
    bool sameFloor(int a, int b) const { return floorOf(a) == floorOf(b); }
};

class MessPlan {
    int rate, rebate, least;

public:
    MessPlan(int rate, int rebate, int least) : rate(rate), rebate(rebate), least(least) {}
    int bill(int days, int absent) const {
        int less = absent >= least ? absent * rebate : 0;
        return days * rate - less;
    }
};

class LateFine {
    int perDay, cap;

public:
    LateFine(int perDay, int cap) : perDay(perDay), cap(cap) {}
    int fine(int days) const { return min(cap, days * perDay); }
};

// ---- The program around your classes. ----
struct Hostel {
    RoomPlan rooms;
    MessPlan mess;
    LateFine late;
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Hostel>> hostels;
    while (q--) {
        string kind, name;
        int a, b;
        cin >> kind >> name;
        if (kind == "hostel") {
            int perFloor, rate, rebate, least, perDay, cap;
            cin >> perFloor >> rate >> rebate >> least >> perDay >> cap;
            hostels[name] = shared_ptr<Hostel>(new Hostel{RoomPlan(perFloor), MessPlan(rate, rebate, least), LateFine(perDay, cap)});
            continue;
        }
        Hostel& h = *hostels[name];
        cin >> a;
        if (kind == "room") cout << h.rooms.label(a) << "\n";
        else if (kind == "floor") { cin >> b; cout << (h.rooms.sameFloor(a, b) ? "yes" : "no") << "\n"; }
        else if (kind == "mess") { cin >> b; cout << h.mess.bill(a, b) << "\n"; }
        else cout << h.late.fine(a) << "\n";
    }
}
