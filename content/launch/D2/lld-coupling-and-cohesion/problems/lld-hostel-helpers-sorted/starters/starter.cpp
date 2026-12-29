#include <bits/stdc++.h>
using namespace std;

struct HostelUtils {
    static const int ROOMS_PER_FLOOR = 10, MESS_RATE = 90, MESS_REBATE = 40;
    static const int LEAST_ABSENT = 5, FINE_PER_DAY = 2, FINE_CAP = 100;
    static string roomLabel(int room) {
        int floor = (room - 1) / ROOMS_PER_FLOOR;
        return to_string(floor) + "-" + to_string((room - 1) % ROOMS_PER_FLOOR + 1);
    }

    static bool sameFloor(int a, int b) {
        return (a - 1) / ROOMS_PER_FLOOR == (b - 1) / ROOMS_PER_FLOOR;
    }

    static int messBill(int days, int absent) {
        int less = absent >= LEAST_ABSENT ? absent * MESS_REBATE : 0;
        return days * MESS_RATE - less;
    }

    static int lateFine(int days) {
        int all = days * FINE_PER_DAY;
        return all > FINE_CAP ? FINE_CAP : all;
    }
};

// TODO: move each function to the class it belongs to, with that hostel's own numbers
class RoomPlan {
public:
    explicit RoomPlan(int perFloor) {}
    string label(int room) const { return HostelUtils::roomLabel(room); }
    bool sameFloor(int a, int b) const { return HostelUtils::sameFloor(a, b); }
};

class MessPlan {
public:
    MessPlan(int rate, int rebate, int least) {}
    int bill(int days, int absent) const { return HostelUtils::messBill(days, absent); }
};

class LateFine {
public:
    LateFine(int perDay, int cap) {}
    int fine(int days) const { return HostelUtils::lateFine(days); }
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
