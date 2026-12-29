#include <bits/stdc++.h>
using namespace std;

struct Limit {
    virtual ~Limit() = default;
    virtual bool allows(int day, long long amount) const = 0;
    virtual void spent(int day, long long amount) = 0;
};

class DayLimit : public Limit {
    long long most, sum = 0;
    int lastDay = 0;

public:
    explicit DayLimit(long long most) : most(most) {}
    bool allows(int day, long long amount) const override { return (day == lastDay ? sum : 0) + amount <= most; }
    void spent(int day, long long amount) override {
        if (day != lastDay) sum = 0;
        lastDay = day;
        sum += amount;
    }
};

// One spending is one unit, whatever the amount.
class CountLimit : public Limit {
    DayLimit units;

public:
    explicit CountLimit(long long most) : units(most) {}
    bool allows(int day, long long amount) const override { return units.allows(day, 1); }
    void spent(int day, long long amount) override { units.spent(day, 1); }
};

class Wallet {
    long long most, rupees = 0;
    vector<shared_ptr<Limit>> limits;
    vector<string> entries;

    bool hasRoom(long long amount) const { return rupees + amount <= most; }

    string refusal(int day, long long amount) const {
        if (amount > rupees) return "low";
        for (const auto& limit : limits)
            if (!limit->allows(day, amount)) return "limit";
        return "";
    }

    void spend(const string& kind, int day, long long amount) {
        record(kind, amount, -amount);
        for (const auto& limit : limits) limit->spent(day, amount);
    }

    void record(const string& kind, long long amount, long long change) {
        rupees += change;
        entries.push_back(kind + ":" + to_string(amount) + ":" + to_string(rupees));
    }

public:
    explicit Wallet(long long most) : most(most) {}

    void addLimit(shared_ptr<Limit> limit) { limits.push_back(move(limit)); }

    string add(int day, long long amount) {
        if (!hasRoom(amount)) return "full";
        record("add", amount, amount);
        return "ok";
    }

    string pay(int day, long long amount) {
        string why = refusal(day, amount);
        if (!why.empty()) return why;
        spend("pay", day, amount);
        return "ok";
    }

    string send(int day, long long amount, Wallet& other) {
        string why = refusal(day, amount);
        if (!why.empty()) return why;
        if (!other.hasRoom(amount)) return "full";
        spend("sent", day, amount);
        other.record("got", amount, amount);
        return "ok";
    }

    long long balance() const { return rupees; }

    vector<string> statement(int count) const {
        return vector<string>(entries.end() - min<size_t>(count, entries.size()), entries.end());
    }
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
