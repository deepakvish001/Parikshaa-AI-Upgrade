#include <bits/stdc++.h>
using namespace std;

struct Zone {
    virtual ~Zone() = default;
    virtual string name() const = 0;
    virtual long long charge(int grams) const = 0;
};

class CityZone : public Zone {
    string label;
    long long flat;

public:
    CityZone(string name, long long flat) : label(move(name)), flat(flat) {}
    string name() const override { return label; }
    long long charge(int grams) const override { return grams <= 5000 ? flat : 2 * flat; }
};

class StateZone : public Zone {
    string label;
    long long first, step;

public:
    StateZone(string name, long long first, long long step) : label(move(name)), first(first), step(step) {}
    string name() const override { return label; }
    long long charge(int grams) const override { return first + step * ((max(grams, 500) - 1) / 500); }
};

class ShippingDesk {
    vector<shared_ptr<Zone>> zones; // in the order of adding

    const Zone* find(const string& name) const {
        for (const auto& zone : zones) if (zone->name() == name) return zone.get();
        return nullptr;
    }

public:
    bool addZone(shared_ptr<Zone> zone) {
        if (find(zone->name())) return false;
        zones.push_back(move(zone));
        return true;
    }
    long long charge(const string& name, int grams) const {
        const Zone* zone = find(name);
        return zone ? zone->charge(grams) : -1;
    }
    string cheapest(int grams) const {
        string best = "none";
        long long least = LLONG_MAX;
        for (const auto& zone : zones) {
            long long price = zone->charge(grams);
            if (price < least) {
                least = price;
                best = zone->name();
            }
        }
        return best;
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
