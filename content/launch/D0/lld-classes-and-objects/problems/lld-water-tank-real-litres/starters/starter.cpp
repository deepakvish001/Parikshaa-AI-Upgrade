#include <bits/stdc++.h>
using namespace std;

class WaterTank {
public:
    explicit WaterTank(int capacity) {} // TODO
    int fill(int litres) { return 0; }
    int drain(int litres) { return 0; }
    int level() const { return 0; }
    int space() const { return 0; }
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
