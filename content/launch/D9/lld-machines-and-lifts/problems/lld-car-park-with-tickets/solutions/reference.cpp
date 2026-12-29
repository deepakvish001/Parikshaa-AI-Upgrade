#include <bits/stdc++.h>
using namespace std;

struct FeeRule {
    virtual ~FeeRule() = default;
    virtual int fee(const string& size, int minutes) const = 0;
};

class HourlyFee : public FeeRule {
    int freeMinutes;
    map<string, int> rates;

public:
    HourlyFee(int freeMinutes, const map<string, int>& rates) : freeMinutes(freeMinutes), rates(rates) {}
    int fee(const string& size, int minutes) const override {
        return minutes <= freeMinutes ? 0 : rates.at(size) * ((minutes + 59) / 60);
    }
};

class CarPark {
    struct Level {
        map<string, int> free;
        bool open = true;
    };
    struct Ticket {
        string plate, size, spot;
        int level, minute;
        shared_ptr<FeeRule> rule;
    };

    shared_ptr<FeeRule> rule;
    int last = 0;
    vector<Level> levels;
    map<int, Ticket> tickets;
    map<string, int> byPlate;

    bool setOpen(int level, bool open) {
        if (level > (int)levels.size() || levels[level - 1].open == open) return false;
        levels[level - 1].open = open;
        return true;
    }

public:
    explicit CarPark(shared_ptr<FeeRule> feeRule) : rule(move(feeRule)) {}

    int addLevel(int bikes, int cars, int trucks) {
        Level level;
        level.free = {{"bike", bikes}, {"car", cars}, {"truck", trucks}};
        levels.push_back(level);
        return levels.size();
    }

    bool closeLevel(int level) { return setOpen(level, false); }
    bool openLevel(int level) { return setOpen(level, true); }
    void setFeeRule(shared_ptr<FeeRule> next) { rule = move(next); }

    int park(const string& plate, const string& size, int minute) {
        if (byPlate.count(plate)) return 0;
        bool fits = false;
        for (const string spot : {"bike", "car", "truck"}) {
            fits = fits || spot == size;
            for (size_t i = 0; fits && i < levels.size(); i++) {
                if (!levels[i].open || levels[i].free[spot] == 0) continue;
                levels[i].free[spot]--;
                tickets[++last] = Ticket{plate, size, spot, (int)i + 1, minute, rule};
                byPlate[plate] = last;
                return last;
            }
        }
        return 0;
    }

    int leave(int ticket, int minute) {
        auto it = tickets.find(ticket);
        if (it == tickets.end()) return -1;
        Ticket t = it->second;
        tickets.erase(it);
        byPlate.erase(t.plate);
        levels[t.level - 1].free[t.spot]++;
        return t.rule->fee(t.size, minute - t.minute);
    }

    string where(const string& plate) const {
        auto it = byPlate.find(plate);
        if (it == byPlate.end()) return "none";
        const Ticket& t = tickets.at(it->second);
        return to_string(t.level) + " " + t.spot;
    }

    int free(const string& size) const {
        int sum = 0;
        for (const Level& level : levels) if (level.open) sum += level.free.at(size);
        return sum;
    }
};

// ---- The program around your classes. ----
class FlatFee : public FeeRule {
    int amount;

public:
    explicit FlatFee(int amount) : amount(amount) {}
    int fee(const string&, int) const override { return amount; }
};

int main() {
    int q;
    cin >> q;
    map<string, int> rates{{"bike", 10}, {"car", 20}, {"truck", 50}};
    map<string, unique_ptr<CarPark>> parks;
    CarPark* cp = nullptr;
    while (q--) {
        string name, s, t;
        int a, b, c;
        cin >> name;
        if (name == "at") {
            cin >> s;
            if (!parks.count(s)) parks[s] = make_unique<CarPark>(make_shared<HourlyFee>(0, rates));
            cp = parks[s].get();
        }
        else if (name == "rates") cin >> rates["bike"] >> rates["car"] >> rates["truck"];
        else if (name == "hourly") { cin >> a; cp->setFeeRule(make_shared<HourlyFee>(a, rates)); }
        else if (name == "flat") { cin >> a; cp->setFeeRule(make_shared<FlatFee>(a)); }
        else if (name == "level") { cin >> a >> b >> c; cout << cp->addLevel(a, b, c) << "\n"; }
        else if (name == "close") { cin >> a; cout << (cp->closeLevel(a) ? "yes\n" : "no\n"); }
        else if (name == "open") { cin >> a; cout << (cp->openLevel(a) ? "yes\n" : "no\n"); }
        else if (name == "park") { cin >> s >> t >> a; cout << cp->park(s, t, a) << "\n"; }
        else if (name == "leave") { cin >> a >> b; cout << cp->leave(a, b) << "\n"; }
        else if (name == "where") { cin >> s; cout << cp->where(s) << "\n"; }
        else { cin >> s; cout << cp->free(s) << "\n"; }
    }
}
