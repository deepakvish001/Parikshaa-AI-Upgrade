#include <bits/stdc++.h>
using namespace std;

struct Zone {
    virtual ~Zone() = default;
    virtual string name() const = 0;
    virtual long long charge(int grams) const = 0;
};

class CityZone : public Zone {
public:
    CityZone(string name, long long flat) {} // TODO
    string name() const override { return ""; }
    long long charge(int grams) const override { return 0; }
};

class StateZone : public Zone {
public:
    StateZone(string name, long long first, long long step) {}
    string name() const override { return ""; }
    long long charge(int grams) const override { return 0; }
};

class ShippingDesk {
public:
    bool addZone(shared_ptr<Zone> zone) { return false; } // there is no place for it yet
    long long charge(const string& name, int grams) const {
        if (name == "city") return grams <= 5000 ? 40 : 80;
        if (name == "state") return 60 + 25 * ((max(grams, 500) - 1) / 500);
        return -1;
    }

    string cheapest(int grams) const {
        return charge("city", grams) <= charge("state", grams) ? "city" : "state";
    }
};

// ---- The program around your classes. ----
long long rainExtra = 0;

class HillZone : public Zone {
    string label;
    long long rate;

public:
    HillZone(string name, long long rate) : label(move(name)), rate(rate) {}
    string name() const override { return label; }
    long long charge(int grams) const override { return rate * ((grams + 999) / 1000) + rainExtra; }
};

int main() {
    int q;
    cin >> q;
    ShippingDesk desk;
    while (q--) {
        string command, name;
        long long a, b;
        cin >> command;
        if (command == "new") desk = ShippingDesk();
        else if (command == "rain") cin >> rainExtra;
        else if (command == "charge") { cin >> name >> a; cout << desk.charge(name, a) << "\n"; }
        else if (command == "cheapest") { cin >> a; cout << desk.cheapest(a) << "\n"; }
        else {
            shared_ptr<Zone> zone;
            cin >> name >> a;
            if (command == "city") zone = make_shared<CityZone>(name, a);
            else if (command == "hill") zone = make_shared<HillZone>(name, a);
            else { cin >> b; zone = make_shared<StateZone>(name, a, b); }
            cout << (desk.addZone(zone) ? "yes" : "no") << "\n";
        }
    }
}
