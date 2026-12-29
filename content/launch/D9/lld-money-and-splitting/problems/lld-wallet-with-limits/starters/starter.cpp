#include <bits/stdc++.h>
using namespace std;

struct Limit {
    virtual ~Limit() = default;
    virtual bool allows(int day, long long amount) const = 0;
    virtual void spent(int day, long long amount) = 0;
};

class DayLimit : public Limit {
public:
    explicit DayLimit(long long most) {} // TODO
    bool allows(int day, long long amount) const override { return false; }
    void spent(int day, long long amount) override {}
};

class CountLimit : public Limit {
public:
    explicit CountLimit(long long most) {}
    bool allows(int day, long long amount) const override { return false; }
    void spent(int day, long long amount) override {}
};

class Wallet {
public:
    explicit Wallet(long long most) {}
    void addLimit(shared_ptr<Limit> limit) {}
    string add(int day, long long amount) { return ""; }
    string pay(int day, long long amount) { return ""; }
    string send(int day, long long amount, Wallet& other) { return ""; }
    long long balance() const { return 0; }
    vector<string> statement(int count) const { return {}; }
};

// ---- The program around your classes. ----
class Guard : public Limit {
    long long top;

public:
    long long calls = 0, sum = 0;
    explicit Guard(long long top) : top(top) {}
    bool allows(int day, long long amount) const override { return amount <= top; }
    void spent(int day, long long amount) override {
        calls++;
        sum += amount;
    }
};

int main() {
    int q, day, count;
    cin >> q;
    map<string, shared_ptr<Wallet>> wallets;
    map<string, shared_ptr<Limit>> limits;
    map<string, shared_ptr<Guard>> guards;
    while (q--) {
        string name, who, b;
        long long n;
        cin >> name >> who;
        if (name == "wallet") { cin >> n; wallets[who] = make_shared<Wallet>(n); }
        else if (name == "daily") { cin >> n; limits[who] = make_shared<DayLimit>(n); }
        else if (name == "times") { cin >> n; limits[who] = make_shared<CountLimit>(n); }
        else if (name == "guard") { cin >> n; limits[who] = guards[who] = make_shared<Guard>(n); }
        else if (name == "limit") { cin >> b; wallets[who]->addLimit(limits[b]); }
        else if (name == "add") { cin >> day >> n; cout << wallets[who]->add(day, n) << "\n"; }
        else if (name == "pay") { cin >> day >> n; cout << wallets[who]->pay(day, n) << "\n"; }
        else if (name == "send") { cin >> day >> n >> b; cout << wallets[who]->send(day, n, *wallets[b]) << "\n"; }
        else if (name == "balance") cout << wallets[who]->balance() << "\n";
        else if (name == "statement") {
            cin >> count;
            string text;
            for (const string& entry : wallets[who]->statement(count)) text += (text.empty() ? "" : " ") + entry;
            cout << (text.empty() ? "-" : text) << "\n";
        } else cout << guards[who]->calls << " " << guards[who]->sum << "\n";
    }
}
