#include <bits/stdc++.h>
using namespace std;

struct Pass {
    virtual ~Pass() = default;
    virtual int minutesToPay(int from, int to) const = 0;
    virtual void stayed(int from, int to) = 0;
};

class PeriodPass : public Pass {
    int first, last;

public:
    PeriodPass(int first, int last) : first(first), last(last) {}
    int minutesToPay(int from, int to) const override {
        int free = max(0, min(to, last) - max(from, first));
        return to - from - free;
    }
    void stayed(int, int) override {}
};

class MinutesPass : public Pass {
    int left;

public:
    explicit MinutesPass(int minutes) : left(minutes) {}
    int minutesToPay(int from, int to) const override { return max(0, to - from - left); }
    void stayed(int from, int to) override { left = max(0, left - (to - from)); }
};

class CarPark {
    struct Stay {
        int slot, since, units;
    };

    int slots, rate, unitPrice;
    set<int> charging;
    map<string, Stay> stays;
    map<string, shared_ptr<Pass>> passes;

public:
    CarPark(int slots, const vector<int>& charging, int rate, int unitPrice)
        : slots(slots), rate(rate), unitPrice(unitPrice), charging(charging.begin(), charging.end()) {}

    int enter(const string& plate, bool needsCharger, int now) {
        if (stays.count(plate)) return 0;
        int plain = 0, withCharger = 0;
        for (int slot : free()) {
            int& first = charging.count(slot) ? withCharger : plain;
            if (first == 0) first = slot;
        }
        int slot = needsCharger || plain == 0 ? withCharger : plain;
        if (slot > 0) stays[plate] = {slot, now, 0};
        return slot;
    }

    bool charge(const string& plate, int units) {
        auto it = stays.find(plate);
        if (it == stays.end() || !charging.count(it->second.slot)) return false;
        it->second.units += units;
        return true;
    }

    void setPass(const string& plate, shared_ptr<Pass> pass) { passes[plate] = move(pass); }

    int fee(const string& plate, int now) const {
        auto it = stays.find(plate);
        if (it == stays.end()) return -1;
        const Stay& stay = it->second;
        auto pass = passes.find(plate);
        int minutes = pass == passes.end() ? now - stay.since : pass->second->minutesToPay(stay.since, now);
        return (minutes + 59) / 60 * rate + stay.units * unitPrice;
    }

    int leave(const string& plate, int now) {
        int total = fee(plate, now);
        auto it = stays.find(plate);
        if (it == stays.end()) return total;
        auto pass = passes.find(plate);
        if (pass != passes.end()) pass->second->stayed(it->second.since, now);
        stays.erase(it);
        return total;
    }

    vector<int> free() const {
        set<int> taken;
        for (const auto& entry : stays) taken.insert(entry.second.slot);
        vector<int> out;
        for (int slot = 1; slot <= slots; slot++)
            if (!taken.count(slot)) out.push_back(slot);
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
