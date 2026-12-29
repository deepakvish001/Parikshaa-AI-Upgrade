#include <bits/stdc++.h>
using namespace std;

struct Driver {
    virtual ~Driver() = default;
    virtual bool pay(long long amount) = 0;
    virtual long long left() const = 0;
};

struct Card {
    long long balance;
};

struct Wallet {
    Card card;
    long long cash;
};

class CardDriver : public Driver {
public:
    Wallet wallet;
    CardDriver(long long card, long long cash) : wallet{Card{card}, cash} {}
    bool pay(long long amount) override { return false; } // TODO
    long long left() const override { return wallet.card.balance + wallet.cash; }
};

class Console {
    long long sum = 0;
    int missed = 0;

public:
    bool collect(Driver& driver, long long amount) {
        auto* known = dynamic_cast<CardDriver*>(&driver);
        if (known && known->wallet.card.balance >= amount) {
            known->wallet.card.balance -= amount;
            sum += amount;
            return true;
        }
        missed++;
        return false;
    }

    long long collected() const { return sum; }
    int refused() const { return missed; }
};

// ---- The program around your classes. ----
class FleetDriver : public Driver {
    long long account;

public:
    int asked = 0;
    explicit FleetDriver(long long account) : account(account) {}
    bool pay(long long amount) override {
        asked++;
        if (account < amount) return false;
        account -= amount;
        return true;
    }

    long long left() const override { return account; }
};

int main() {
    int q;
    cin >> q;
    Console console;
    map<string, shared_ptr<Driver>> drivers;
    while (q--) {
        string name, who;
        long long a, b;
        cin >> name;
        if (name == "collected") cout << console.collected() << "\n";
        else if (name == "refused") cout << console.refused() << "\n";
        else {
            cin >> who;
            if (name == "driver") { cin >> a >> b; drivers[who] = make_shared<CardDriver>(a, b); }
            else if (name == "fleet") { cin >> a; drivers[who] = make_shared<FleetDriver>(a); }
            else if (name == "fee") { cin >> a; cout << (console.collect(*drivers[who], a) ? "paid" : "refused") << "\n"; }
            else if (name == "left") cout << drivers[who]->left() << "\n";
            else cout << static_cast<FleetDriver&>(*drivers[who]).asked << "\n";
        }
    }
}
