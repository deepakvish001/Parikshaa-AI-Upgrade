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

// Write Rule, FreeUnit, Percent, Flat and Till here.
class Rule {
public:
    virtual ~Rule() = default;
};
class FreeUnit : public Rule {
public:
    FreeUnit(int item, long long k) {}
};
class Percent : public Rule {
public:
    Percent(long long p) {}
};
class Flat : public Rule {
public:
    Flat(long long m, long long f) {}
};
class Till {
public:
    int add(unique_ptr<Rule> r) { return 0; }
    bool drop(int id) { return false; }
    long long checkout(const vector<Line>& bill) { return 0; }
    int used(int id) { return -1; }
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
