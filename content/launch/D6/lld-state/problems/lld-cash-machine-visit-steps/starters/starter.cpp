#include <bits/stdc++.h>
using namespace std;

struct Bank {
    virtual ~Bank() = default;
    virtual bool accepts(const string& card) = 0;
    virtual bool check(const string& card, int pin) = 0;
    virtual void block(const string& card) = 0;
    virtual bool take(const string& card, int amount) = 0;
};

class CashMachine {
public:
    CashMachine(Bank& bank, int cash) {} // TODO: the machine, and a class for each state
    string fill(int amount) { return ""; }
    string insert(const string& card) { return ""; }
    string pin(int code) { return ""; }
    string amount(int rupees) { return ""; }
    string cancel() { return ""; }
    string state() const { return ""; }
};

// ---- The program around your classes. ----
class CityBank : public Bank {
    map<string, int> pins, balance;
    set<string> blocked;
    string calls;

public:
    void openCard(const string& card, int pin, int money) {
        pins[card] = pin;
        balance[card] = money;
        blocked.erase(card);
    }

    string takeCalls() {
        string all = calls.empty() ? "-" : calls.substr(1);
        calls.clear();
        return all;
    }

    bool accepts(const string& card) override {
        calls += " accepts:" + card;
        return pins.count(card) && !blocked.count(card);
    }

    bool check(const string& card, int pin) override {
        calls += " check:" + card;
        return pins[card] == pin;
    }

    void block(const string& card) override {
        calls += " block:" + card;
        blocked.insert(card);
    }

    bool take(const string& card, int amount) override {
        calls += " take:" + card + ":" + to_string(amount);
        if (balance[card] < amount) return false;
        balance[card] -= amount;
        return true;
    }
};

int main() {
    int q, a, b;
    cin >> q;
    CityBank bank;
    map<string, shared_ptr<CashMachine>> machines;
    while (q--) {
        string name, who, card;
        cin >> name;
        if (name == "calls") { cout << bank.takeCalls() << "\n"; continue; }
        cin >> who;
        if (name == "card") { cin >> a >> b; bank.openCard(who, a, b); continue; }
        if (name == "machine") { cin >> a; machines[who] = make_shared<CashMachine>(bank, a); continue; }
        CashMachine& m = *machines[who];
        if (name == "fill") { cin >> a; cout << m.fill(a); }
        else if (name == "insert") { cin >> card; cout << m.insert(card); }
        else if (name == "pin") { cin >> a; cout << m.pin(a); }
        else if (name == "amount") { cin >> a; cout << m.amount(a); }
        else cout << (name == "cancel" ? m.cancel() : m.state());
        cout << "\n";
    }
}
