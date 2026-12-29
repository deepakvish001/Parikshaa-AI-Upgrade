#include <bits/stdc++.h>
using namespace std;

struct Unit {
    virtual ~Unit() = default;
    virtual long long cost() const = 0;
    virtual long long raiseCost(int percent) const = 0;
    virtual bool canRaise(int percent) const = 0;
    virtual bool giveRaise(int percent) = 0;
};

class Person : public Unit {
    long long pay, most;

public:
    Person(long long pay, long long most) : pay(pay), most(most) {}
    long long cost() const override { return pay; }
    long long raiseCost(int percent) const override { return pay * percent / 100; }
    bool canRaise(int percent) const override { return pay + raiseCost(percent) <= most; }
    bool giveRaise(int percent) override {
        if (!canRaise(percent)) return false;
        pay += raiseCost(percent);
        return true;
    }
};

class Team : public Unit {
    long long budget;
    vector<shared_ptr<Unit>> units;

public:
    explicit Team(long long budget) : budget(budget) {}
    bool add(shared_ptr<Unit> unit) {
        if (cost() + unit->cost() > budget) return false;
        units.push_back(move(unit));
        return true;
    }
    long long cost() const override {
        long long sum = 0;
        for (const auto& u : units) sum += u->cost();
        return sum;
    }
    long long raiseCost(int percent) const override {
        long long sum = 0;
        for (const auto& u : units) sum += u->raiseCost(percent);
        return sum;
    }
    bool canRaise(int percent) const override {
        if (units.empty()) return true;
        if (cost() + raiseCost(percent) > budget) return false;
        for (const auto& u : units) if (!u->canRaise(percent)) return false;
        return true;
    }
    bool giveRaise(int percent) override {
        if (!canRaise(percent)) return false;
        for (const auto& u : units) u->giveRaise(percent);
        return true;
    }
};

// ---- The program around your classes. ----
class Agency : public Unit {
    long long hands, rate;

public:
    Agency(long long hands, long long rate) : hands(hands), rate(rate) {}
    long long cost() const override { return hands * rate; }
    long long raiseCost(int percent) const override { return hands * (rate * percent / 100); }
    bool canRaise(int percent) const override { return percent <= 10 && rate + rate * percent / 100 <= 5000; }
    bool giveRaise(int percent) override {
        if (!canRaise(percent)) return false;
        rate += rate * percent / 100;
        return true;
    }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Unit>> units;
    auto say = [](bool ok) { cout << (ok ? "yes" : "no") << "\n"; };
    while (q--) {
        string name, key, team;
        long long a, b;
        cin >> name >> key;
        if (name == "person") { cin >> a >> b; units[key] = make_shared<Person>(a, b); }
        else if (name == "team") { cin >> a; units[key] = make_shared<Team>(a); }
        else if (name == "agency") { cin >> a >> b; units[key] = make_shared<Agency>(a, b); }
        else if (name == "cost") cout << units[key]->cost() << "\n";
        else if (name == "more") { cin >> a; cout << units[key]->raiseCost((int)a) << "\n"; }
        else if (name == "add") { cin >> team; say(dynamic_pointer_cast<Team>(units[team])->add(units[key])); }
        else if (name == "can") { cin >> a; say(units[key]->canRaise((int)a)); }
        else { cin >> a; say(units[key]->giveRaise((int)a)); }
    }
}
