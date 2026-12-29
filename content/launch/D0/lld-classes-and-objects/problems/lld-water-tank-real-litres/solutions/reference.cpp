#include <bits/stdc++.h>
using namespace std;

class WaterTank {
    int capacity;
    int water = 0;

public:
    explicit WaterTank(int capacity) : capacity(capacity) {}
    int fill(int litres) {
        int moved = min(litres, space());
        water += moved;
        return moved;
    }
    int drain(int litres) {
        int moved = min(litres, water);
        water -= moved;
        return moved;
    }
    int level() const { return water; }
    int space() const { return capacity - water; }
};

// ---- The program around your classes. ----
int pour(WaterTank& source, WaterTank& target, int litres) {
    int taken = source.drain(litres);
    int moved = target.fill(taken);
    source.fill(taken - moved);
    return moved;
}

int main() {
    int q, x;
    cin >> q;
    map<string, unique_ptr<WaterTank>> tanks;
    while (q--) {
        string command, name, other;
        cin >> command >> name;
        if (command == "tank") {
            cin >> x;
            tanks[name] = make_unique<WaterTank>(x);
            continue;
        }
        WaterTank& tank = *tanks[name];
        if (command == "fill") { cin >> x; cout << tank.fill(x) << "\n"; }
        else if (command == "drain") { cin >> x; cout << tank.drain(x) << "\n"; }
        else if (command == "pour") { cin >> other >> x; cout << pour(tank, *tanks[other], x) << "\n"; }
        else cout << (command == "level" ? tank.level() : tank.space()) << "\n";
    }
}
