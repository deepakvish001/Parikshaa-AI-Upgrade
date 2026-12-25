#include <iostream>
#include <memory>
#include <vector>
using namespace std;

// Write Dish, Thali, Chai and Sweet here.
struct Dish {
    virtual int cost() const { return 0; }
    virtual ~Dish() = default;
};
struct Thali : Dish { Thali(int r) {} };
struct Chai : Dish { Chai(int c) {} };
struct Sweet : Dish { Sweet(int p) {} };

int main() {
    int n;
    cin >> n;
    vector<unique_ptr<Dish>> orders;
    for (int i = 0; i < n; i++) {
        char kind;
        int x;
        cin >> kind >> x;
        if (kind == 'T') orders.push_back(make_unique<Thali>(x));
        else if (kind == 'C') orders.push_back(make_unique<Chai>(x));
        else orders.push_back(make_unique<Sweet>(x));
    }
    long long total = 0;
    for (const auto& d : orders) {
        int c = d->cost();
        cout << c << '\n';
        total += c;
    }
    cout << "total " << total << '\n';
    return 0;
}
