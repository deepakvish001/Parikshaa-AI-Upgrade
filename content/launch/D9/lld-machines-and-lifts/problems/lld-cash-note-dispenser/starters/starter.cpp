#include <bits/stdc++.h>
using namespace std;

struct Feeder {
    virtual ~Feeder() = default;
    virtual bool push(int value, int count) = 0;
    virtual void present() = 0;
    virtual void pullBack() = 0;
};

class CashMachine {
public:
    CashMachine(shared_ptr<Feeder> feeder, int room, int perSlip, int perDay) {} // TODO
    int load(int value, int count) { return 0; }
    string withdraw(const string& card, int amount) { return ""; }
    int notesLeft(int value) const { return 0; }
    int total() const { return 0; }
    int leftToday(const string& card) const { return 0; }
    void newDay() {}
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
