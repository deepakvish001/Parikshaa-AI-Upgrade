#include <algorithm>
#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

struct Line {
    int item;
    long long qty;
};
vector<long long> price;

class Rule {
public:
    int id = 0;
    int uses = 0;
    virtual ~Rule() = default;
    virtual long long off(const vector<Line>& bill, long long due) const = 0;
};

class FreeUnit : public Rule {
    int item;
    long long k;

public:
    FreeUnit(int item, long long k) : item(item), k(k) {}
    long long off(const vector<Line>& bill, long long) const override {
        long long total = 0;
        for (const Line& l : bill)
            if (l.item == item) total += l.qty;
        return total / k * price[item];
    }
};

class Percent : public Rule {
    long long p;

public:
    Percent(long long p) : p(p) {}
    long long off(const vector<Line>&, long long due) const override { return due * p / 100; }
};

class Flat : public Rule {
    long long m, f;

public:
    Flat(long long m, long long f) : m(m), f(f) {}
    long long off(const vector<Line>&, long long due) const override { return due >= m ? f : 0; }
};

class Till {
    vector<unique_ptr<Rule>> rules;
    int made = 0;

public:
    int add(unique_ptr<Rule> r) {
        r->id = ++made;
        rules.push_back(move(r));
        return made;
    }
    bool drop(int id) {
        for (size_t i = 0; i < rules.size(); i++)
            if (rules[i]->id == id) {
                rules.erase(rules.begin() + i);
                return true;
            }
        return false;
    }
    long long checkout(const vector<Line>& bill) {
        long long due = 0;
        for (const Line& l : bill) due += price[l.item] * l.qty;
        long long full = due;
        for (auto& r : rules) {
            long long cut = min(r->off(bill, full), due);
            if (cut > 0) r->uses++;
            due -= cut;
        }
        return due;
    }
    int used(int id) {
        for (auto& r : rules)
            if (r->id == id) return r->uses;
        return -1;
    }
};

int main() {
    int n, q;
    cin >> n >> q;
    price.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> price[i];
    Till till;
    while (q--) {
        string op;
        cin >> op;
        if (op == "free") {
            int item;
            long long k;
            cin >> item >> k;
            cout << till.add(make_unique<FreeUnit>(item, k)) << '\n';
        } else if (op == "pct") {
            long long p;
            cin >> p;
            cout << till.add(make_unique<Percent>(p)) << '\n';
        } else if (op == "flat") {
            long long m, f;
            cin >> m >> f;
            cout << till.add(make_unique<Flat>(m, f)) << '\n';
        } else if (op == "drop") {
            int id;
            cin >> id;
            cout << (till.drop(id) ? "ok" : "no") << '\n';
        } else if (op == "used") {
            int id;
            cin >> id;
            cout << till.used(id) << '\n';
        } else {
            int c;
            cin >> c;
            vector<Line> bill(c);
            for (Line& l : bill) cin >> l.item >> l.qty;
            cout << till.checkout(bill) << '\n';
        }
    }
    return 0;
}
