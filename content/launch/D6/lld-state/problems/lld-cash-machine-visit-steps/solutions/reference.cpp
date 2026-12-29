#include <bits/stdc++.h>
using namespace std;

struct Bank {
    virtual ~Bank() = default;
    virtual bool accepts(const string& card) = 0;
    virtual bool check(const string& card, int pin) = 0;
    virtual void block(const string& card) = 0;
    virtual bool take(const string& card, int amount) = 0;
};

class CashMachine;

class Step {
protected:
    CashMachine& machine;

public:
    explicit Step(CashMachine& machine) : machine(machine) {}
    virtual ~Step() = default;
    virtual string name() const = 0;
    virtual string fill(int) { return "refused"; }
    virtual string insert(const string&) { return "refused"; }
    virtual string pin(int) { return "refused"; }
    virtual string amount(int) { return "refused"; }
    virtual string cancel() { return "refused"; }
};

class CashMachine {
    shared_ptr<Step> step;

public:
    Bank& bank;
    int cash;

    CashMachine(Bank& bank, int cash) : bank(bank), cash(cash) { endVisit(); }
    CashMachine(const CashMachine&) = delete;
    void go(shared_ptr<Step> following) { step = following; }
    void endVisit();
    // The copy keeps the state alive while it puts another one in its place.
    string fill(int amount) { auto now = step; return now->fill(amount); }
    string insert(const string& card) { auto now = step; return now->insert(card); }
    string pin(int code) { auto now = step; return now->pin(code); }
    string amount(int rupees) { auto now = step; return now->amount(rupees); }
    string cancel() { auto now = step; return now->cancel(); }
    string state() const { return step->name(); }
};

class Visit : public Step {
protected:
    string card;

public:
    Visit(CashMachine& machine, const string& card) : Step(machine), card(card) {}
    string cancel() override {
        machine.endVisit();
        return "card";
    }
};

class NeedAmount : public Visit {
public:
    using Visit::Visit;
    string name() const override { return "amount"; }
    string amount(int rupees) override {
        if (rupees % 100 != 0) return "notes";
        if (rupees > machine.cash) return "short";
        if (!machine.bank.take(card, rupees)) return "balance";
        machine.cash -= rupees;
        machine.endVisit();
        return "paid";
    }
};

class NeedPin : public Visit {
    int wrong = 0;

public:
    using Visit::Visit;
    string name() const override { return "pin"; }
    string pin(int code) override {
        if (machine.bank.check(card, code)) {
            machine.go(make_shared<NeedAmount>(machine, card));
            return "ok";
        }
        if (++wrong < 3) return "wrong";
        machine.bank.block(card);
        machine.endVisit();
        return "kept";
    }
};

class Empty : public Step {
public:
    using Step::Step;
    string name() const override { return "empty"; }
    string fill(int amount) override {
        machine.cash += amount;
        machine.endVisit();
        return "ok";
    }
};

class Ready : public Empty {
public:
    using Empty::Empty;
    string name() const override { return "ready"; }
    string insert(const string& card) override {
        if (!machine.bank.accepts(card)) return "returned";
        machine.go(make_shared<NeedPin>(machine, card));
        return "ok";
    }
};

void CashMachine::endVisit() {
    if (cash > 0) go(make_shared<Ready>(*this));
    else go(make_shared<Empty>(*this));
}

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
