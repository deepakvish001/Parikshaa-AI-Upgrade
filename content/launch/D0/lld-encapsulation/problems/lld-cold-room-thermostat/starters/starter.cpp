#include <bits/stdc++.h>
using namespace std;

class Thermostat {
public:
    Thermostat(int low, int high) {} // TODO
    bool read(int degrees) { return false; }
    bool setLimits(int low, int high) { return false; }
    int current() const { return 0; }
    int badReadings() const { return 0; }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, unique_ptr<Thermostat>> rooms;
    while (q--) {
        string name, who;
        int a, b;
        cin >> name >> who;
        if (name == "room") {
            cin >> a >> b;
            rooms[who] = make_unique<Thermostat>(a, b);
            continue;
        }
        Thermostat& room = *rooms.at(who);
        if (name == "read") { cin >> a; cout << (room.read(a) ? "yes" : "no") << "\n"; }
        else if (name == "limits") { cin >> a >> b; cout << (room.setLimits(a, b) ? "yes" : "no") << "\n"; }
        else cout << (name == "now" ? room.current() : room.badReadings()) << "\n";
    }
}
