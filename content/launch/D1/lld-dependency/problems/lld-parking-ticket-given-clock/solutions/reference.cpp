#include <bits/stdc++.h>
using namespace std;

struct Clock {
    virtual ~Clock() = default;
    virtual int now() const = 0;
};

class ParkingTicket {
    shared_ptr<Clock> clock;
    int entered;
    int paid = 0;
    int paidAt = -1;
    bool out = false;

    int due(int now) const {
        if (out || (paidAt >= 0 && now - paidAt <= 10)) return 0;
        return price(now - entered) - paid;
    }
    static int price(int minutes) {
        if (minutes <= 15) return 0;
        return minutes / 1440 * 150 + min(150, (minutes % 1440 + 59) / 60 * 20);
    }

public:
    explicit ParkingTicket(shared_ptr<Clock> given) : clock(move(given)), entered(clock->now()) {}
    int fee() const { return due(clock->now()); }
    int pay() {
        int now = clock->now();
        int amount = due(now);
        if (amount > 0) {
            paid += amount;
            paidAt = now;
        }
        return amount;
    }
    bool leave() {
        if (out || fee() > 0) return false;
        out = true;
        return true;
    }
};

// ---- The program around your classes. ----
struct HandClock : public Clock {
    int time = 0;
    int now() const override { return time; }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<HandClock>> clocks;
    for (string s : {"gate", "tower"}) clocks[s] = make_shared<HandClock>();
    vector<ParkingTicket> tickets;
    while (q--) {
        string name, which;
        int x;
        cin >> name;
        if (name == "tick") { cin >> which >> x; clocks[which]->time += x; }
        else if (name == "enter") { cin >> which; tickets.push_back(ParkingTicket(clocks[which])); }
        else {
            cin >> x;
            ParkingTicket& t = tickets[x - 1];
            if (name == "leave") cout << (t.leave() ? "yes" : "no") << "\n";
            else cout << (name == "fee" ? t.fee() : t.pay()) << "\n";
        }
    }
}
