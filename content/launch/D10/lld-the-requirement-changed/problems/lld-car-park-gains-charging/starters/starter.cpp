#include <bits/stdc++.h>
using namespace std;

struct Pass {
    virtual ~Pass() = default;
    virtual int minutesToPay(int from, int to) const = 0;
    virtual void stayed(int from, int to) = 0;
};

class PeriodPass : public Pass {
public:
    PeriodPass(int first, int last) {} // TODO: a pass for some days
    int minutesToPay(int from, int to) const override { return to - from; }
    void stayed(int from, int to) override {}
};

class MinutesPass : public Pass {
public:
    explicit MinutesPass(int minutes) {} // new: a pass with prepaid minutes
    int minutesToPay(int from, int to) const override { return to - from; }
    void stayed(int from, int to) override {}
};

class CarPark {
public:
    int rate;
    vector<string> plates; // slot -> plate or "", slot 0 is not used
    vector<int> since;

    CarPark(int slots, const vector<int>& charging, int rate, int unitPrice)
        : rate(rate), plates(slots + 1), since(slots + 1) {}

    int slotOf(const string& plate) const {
        for (int slot = 1; slot < (int)plates.size(); slot++) {
            if (plates[slot] == plate) return slot;
        }
        return 0;
    }

    int enter(const string& plate, bool needsCharger, int now) {
        if (slotOf(plate) != 0) return 0;
        for (int slot = 1; slot < (int)plates.size(); slot++) {
            if (plates[slot].empty()) {
                plates[slot] = plate;
                since[slot] = now;
                return slot;
            }
        }
        return 0;
    }

    bool charge(const string& plate, int units) { return false; } // new

    void setPass(const string& plate, shared_ptr<Pass> pass) {} // new

    int fee(const string& plate, int now) const {
        int slot = slotOf(plate);
        if (slot == 0) return -1;
        int minutes = now - since[slot];
        int hours = minutes / 60;
        if (minutes % 60 > 0) hours++;
        return hours * rate;
    }

    int leave(const string& plate, int now) {
        int slot = slotOf(plate);
        if (slot == 0) return -1;
        int minutes = now - since[slot];
        int hours = minutes / 60;
        if (minutes % 60 > 0) hours++;
        plates[slot] = "";
        return hours * rate;
    }

    vector<int> free() const {
        vector<int> out;
        for (int slot = 1; slot < (int)plates.size(); slot++) {
            if (plates[slot].empty()) out.push_back(slot);
        }
        return out;
    }
};

// ---- The program around your classes. ----
class FreeStays : public Pass {
    int left;

public:
    explicit FreeStays(int stays) : left(stays) {}
    int minutesToPay(int from, int to) const override { return left > 0 ? 0 : to - from; }
    void stayed(int, int) override { left--; }
};

int main() {
    int q;
    cin >> q;
    unique_ptr<CarPark> park;
    map<string, shared_ptr<Pass>> passes;
    while (q--) {
        string command, name, word;
        int a, b, c, k;
        cin >> command;
        if (command == "park") {
            cin >> a >> b >> c >> k;
            vector<int> charging(k);
            for (int& slot : charging) cin >> slot;
            park = make_unique<CarPark>(a, charging, b, c);
            continue;
        }
        if (command == "free") {
            string row;
            for (int slot : park->free()) row += (row.empty() ? "" : " ") + to_string(slot);
            cout << (row.empty() ? "-" : row) << "\n";
            continue;
        }
        cin >> name;
        if (command == "period") { cin >> a >> b; passes[name] = make_shared<PeriodPass>(a, b); }
        else if (command == "minutes") { cin >> a; passes[name] = make_shared<MinutesPass>(a); }
        else if (command == "stays") { cin >> a; passes[name] = make_shared<FreeStays>(a); }
        else if (command == "give") { cin >> word; park->setPass(name, passes[word]); }
        else if (command == "enter") { cin >> word >> a; cout << park->enter(name, word == "electric", a) << "\n"; }
        else if (command == "charge") { cin >> a; cout << (park->charge(name, a) ? "yes\n" : "no\n"); }
        else if (command == "fee") { cin >> a; cout << park->fee(name, a) << "\n"; }
        else { cin >> a; cout << park->leave(name, a) << "\n"; }
    }
}
