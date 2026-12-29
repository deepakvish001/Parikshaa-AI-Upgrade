#include <bits/stdc++.h>
using namespace std;

struct Feeder {
    virtual ~Feeder() = default;
    virtual bool push(int value, int count) = 0;
    virtual void present() = 0;
    virtual void pullBack() = 0;
};

struct Cassette {
    int notes = 0;
    bool blocked = false;

    int load(int count, int room) {
        int taken = min(count, room - notes);
        notes += taken;
        blocked = false;
        return taken;
    }
};

class CashMachine {
    using Plan = map<int, int, greater<int>>;  // value -> count, largest first

    shared_ptr<Feeder> feeder;
    int room, perSlip, perDay;
    map<int, Cassette, greater<int>> cassettes;
    map<string, int> today;

    // Fills the plan and returns true if the rest can be paid with the values from here on.
    bool makePlan(map<int, Cassette, greater<int>>::iterator at, int rest, Plan& plan, set<pair<int, int>>& hopeless) {
        if (rest == 0) return true;
        while (at != cassettes.end() && at->second.blocked) ++at;
        if (at == cassettes.end() || hopeless.count({at->first, rest})) return false;
        int value = at->first;
        for (int n = min(at->second.notes, rest / value); n >= 0; n--) {
            if (makePlan(std::next(at), rest - n * value, plan, hopeless)) {
                if (n > 0) plan[value] = n;
                return true;
            }
        }
        hopeless.insert({value, rest});
        return false;
    }

    bool handOut(const Plan& plan) {
        for (const auto& [value, n] : plan) {
            if (!feeder->push(value, n)) {
                cassettes[value].blocked = true;
                feeder->pullBack();
                return false;
            }
        }
        feeder->present();
        return true;
    }

public:
    CashMachine(shared_ptr<Feeder> feeder, int room, int perSlip, int perDay)
        : feeder(move(feeder)), room(room), perSlip(perSlip), perDay(perDay) {}

    int load(int value, int count) { return cassettes[value].load(count, room); }

    string withdraw(const string& card, int amount) {
        if (amount > perSlip) return "over-slip";
        if (amount > leftToday(card)) return "over-day";
        Plan plan;
        set<pair<int, int>> hopeless;
        if (!makePlan(cassettes.begin(), amount, plan, hopeless)) return "no-notes";
        if (!handOut(plan)) return "jam";
        for (const auto& [value, n] : plan) cassettes[value].notes -= n;
        today[card] += amount;
        return "paid";
    }

    int notesLeft(int value) const {
        auto it = cassettes.find(value);
        return it == cassettes.end() ? 0 : it->second.notes;
    }

    int total() const {
        int sum = 0;
        for (const auto& [value, cassette] : cassettes) sum += value * cassette.notes;
        return sum;
    }

    int leftToday(const string& card) const {
        auto it = today.find(card);
        return perDay - (it == today.end() ? 0 : it->second);
    }

    void newDay() { today.clear(); }
};

// ---- The program around your classes. ----
struct NotingFeeder : Feeder {
    set<int> jams;
    string calls;

    bool push(int value, int count) override {
        bool good = !jams.count(value);
        calls += " " + to_string(value) + "x" + to_string(count) + (good ? "" : "!");
        return good;
    }
    void present() override { calls += " open"; }
    void pullBack() override { calls += " back"; }
};

int main() {
    int q, a, b, c;
    cin >> q;
    shared_ptr<NotingFeeder> feeder;
    unique_ptr<CashMachine> machine;
    while (q--) {
        string name, card;
        cin >> name;
        if (name == "new") {
            cin >> a >> b >> c;
            feeder = make_shared<NotingFeeder>();
            machine = make_unique<CashMachine>(feeder, a, b, c);
        }
        else if (name == "load") { cin >> a >> b; cout << machine->load(a, b) << "\n"; }
        else if (name == "take") {
            cin >> card >> a;
            feeder->calls.clear();
            string word = machine->withdraw(card, a);
            cout << word << feeder->calls << "\n";
        }
        else if (name == "jam") { cin >> a; feeder->jams.insert(a); }
        else if (name == "fix") { cin >> a; feeder->jams.erase(a); }
        else if (name == "notes") { cin >> a; cout << machine->notesLeft(a) << "\n"; }
        else if (name == "total") cout << machine->total() << "\n";
        else if (name == "left") { cin >> card; cout << machine->leftToday(card) << "\n"; }
        else machine->newDay();
    }
}
