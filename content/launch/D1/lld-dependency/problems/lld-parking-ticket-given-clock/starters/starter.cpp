#include <bits/stdc++.h>
using namespace std;

struct Clock {
    virtual ~Clock() = default;
    virtual int now() const = 0;
};

class ParkingTicket {
public:
    explicit ParkingTicket(shared_ptr<Clock> clock) {} // TODO
    int fee() const { return 0; }
    int pay() { return 0; }
    bool leave() { return false; }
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
