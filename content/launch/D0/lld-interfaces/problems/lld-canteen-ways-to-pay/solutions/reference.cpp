#include <bits/stdc++.h>
using namespace std;

struct PayMethod {
    virtual ~PayMethod() = default;
    virtual bool pay(long long amount) = 0;
    virtual long long left() const = 0;
};

class Cash : public PayMethod {
    long long money;

public:
    explicit Cash(long long inHand) : money(inHand) {}
    bool pay(long long amount) override {
        if (amount > money) return false;
        money -= amount;
        return true;
    }
    long long left() const override { return money; }
};

class Upi : public PayMethod {
    long long balance, limit;

public:
    Upi(long long balance, long long limit) : balance(balance), limit(limit) {}
    bool pay(long long amount) override {
        if (amount > limit || amount > balance) return false;
        balance -= amount;
        return true;
    }
    long long left() const override { return balance; }
};

class Khata : public PayMethod {
    long long limit, owed = 0;

public:
    explicit Khata(long long limit) : limit(limit) {}
    bool pay(long long amount) override {
        if (owed + amount > limit) return false;
        owed += amount;
        return true;
    }
    long long left() const override { return limit - owed; }
};

class Counter {
    long long sum = 0, refusals = 0;

public:
    bool collect(long long amount, PayMethod& method) {
        bool paid = method.pay(amount);
        if (paid) sum += amount;
        else refusals++;
        return paid;
    }
    long long taken() const { return sum; }
    long long refused() const { return refusals; }
};

// ---- The program around your classes. ----
class Coupons : public PayMethod {
    long long number, worth;

public:
    Coupons(long long number, long long worth) : number(number), worth(worth) {}
    bool pay(long long amount) override {
        if (number == 0 || amount > worth) return false;
        number--;
        return true;
    }
    long long left() const override { return number * worth; }
};

int main() {
    int q;
    cin >> q;
    Counter counter;
    map<string, shared_ptr<PayMethod>> methods;
    while (q--) {
        string word, name;
        long long a, b;
        cin >> word;
        if (word == "taken") cout << counter.taken() << "\n";
        else if (word == "refused") cout << counter.refused() << "\n";
        else {
            cin >> name;
            if (word == "cash") { cin >> a; methods[name] = make_shared<Cash>(a); }
            else if (word == "upi") { cin >> a >> b; methods[name] = make_shared<Upi>(a, b); }
            else if (word == "khata") { cin >> a; methods[name] = make_shared<Khata>(a); }
            else if (word == "coupons") { cin >> a >> b; methods[name] = make_shared<Coupons>(a, b); }
            else if (word == "bill") { cin >> a; cout << (counter.collect(a, *methods[name]) ? "paid" : "refused") << "\n"; }
            else cout << methods[name]->left() << "\n";
        }
    }
}
