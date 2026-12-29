#include <bits/stdc++.h>
using namespace std;

struct Wallet {
    virtual ~Wallet() = default;
    virtual long long balance() const = 0;
    virtual bool pay(long long amount) = 0;
};

struct Rechargeable : public Wallet {
    virtual void recharge(long long amount) = 0;
};

class Purse {
    long long money;

public:
    explicit Purse(long long money) : money(money) {}
    long long amount() const { return money; }
    bool take(long long wanted) {
        if (wanted > money) return false;
        money -= wanted;
        return true;
    }
    void add(long long more) { money += more; }
};

class RechargeWallet : public Rechargeable {
    Purse purse;

public:
    explicit RechargeWallet(long long balance) : purse(balance) {}
    long long balance() const override { return purse.amount(); }
    bool pay(long long amount) override { return purse.take(amount); }
    void recharge(long long amount) override { purse.add(amount); }
};

class GiftWallet : public Wallet {
    Purse purse;

public:
    explicit GiftWallet(long long balance) : purse(balance) {}
    long long balance() const override { return purse.amount(); }
    bool pay(long long amount) override { return purse.take(amount); }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    vector<pair<string, shared_ptr<Wallet>>> wallets;
    auto at = [&](const string& name) {
        for (auto& w : wallets) if (w.first == name) return w.second;
        return shared_ptr<Wallet>();
    };
    while (q--) {
        string what, name;
        long long amount;
        cin >> what;
        if (what == "open") { cin >> name >> amount; wallets.push_back({name, make_shared<RechargeWallet>(amount)}); }
        else if (what == "gift") { cin >> name >> amount; wallets.push_back({name, make_shared<GiftWallet>(amount)}); }
        else if (what == "pay") { cin >> name >> amount; cout << (at(name)->pay(amount) ? "paid\n" : "refused\n"); }
        else if (what == "balance") { cin >> name; cout << at(name)->balance() << "\n"; }
        else if (what == "bonus") {
            cin >> amount;
            for (auto& w : wallets) {
                auto r = dynamic_pointer_cast<Rechargeable>(w.second);
                if (!r) continue;
                try { r->recharge(amount); }
                catch (const invalid_argument&) { cout << "broken\n"; }
            }
        } else {
            string names;
            for (auto& w : wallets)
                if (dynamic_pointer_cast<Rechargeable>(w.second)) names += (names.empty() ? "" : " ") + w.first;
            cout << (names.empty() ? "-" : names) << "\n";
        }
    }
}
