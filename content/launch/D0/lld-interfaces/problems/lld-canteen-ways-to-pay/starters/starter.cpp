#include <bits/stdc++.h>
using namespace std;

struct PayMethod {
    virtual ~PayMethod() = default;
    virtual bool pay(long long amount) = 0;
    virtual long long left() const = 0;
};

class Cash : public PayMethod {
public:
    explicit Cash(long long inHand) {} // TODO
    bool pay(long long amount) override { return false; }
    long long left() const override { return 0; }
};

class Upi : public PayMethod {
public:
    Upi(long long balance, long long limit) {}
    bool pay(long long amount) override { return false; }
    long long left() const override { return 0; }
};

class Khata : public PayMethod {
public:
    explicit Khata(long long limit) {}
    bool pay(long long amount) override { return false; }
    long long left() const override { return 0; }
};

class Counter {
public:
    bool collect(long long amount, PayMethod& method) { return false; }
    long long taken() const { return 0; }
    long long refused() const { return 0; }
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
