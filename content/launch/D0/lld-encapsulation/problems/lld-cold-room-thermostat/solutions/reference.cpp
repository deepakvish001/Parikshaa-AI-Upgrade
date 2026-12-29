#include <bits/stdc++.h>
using namespace std;

class Thermostat {
    int low, high, temperature;
    int bad = 0;

    void keep(int degrees) { temperature = max(low, min(high, degrees)); }

public:
    Thermostat(int low, int high) : low(low), high(high), temperature(low) {}
    bool read(int degrees) {
        keep(degrees);
        bool good = temperature == degrees;
        if (!good) bad++;
        return good;
    }
    bool setLimits(int newLow, int newHigh) {
        if (newLow > newHigh) return false;
        low = newLow;
        high = newHigh;
        keep(temperature);
        return true;
    }
    int current() const { return temperature; }
    int badReadings() const { return bad; }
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
