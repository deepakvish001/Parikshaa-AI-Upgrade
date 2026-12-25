#include <iostream>
#include <memory>
#include <vector>
using namespace std;

class Dish {
public:
    virtual int cost() const = 0;
    virtual ~Dish() = default;
};

class Thali : public Dish {
    int rotis;

public:
    Thali(int r) : rotis(r) {}
    int cost() const override { return 60 + 8 * rotis; }
};

class Chai : public Dish {
    int cups;

public:
    Chai(int c) : cups(c) {}
    int cost() const override { return 12 * (cups - (cups + 2) / 3); }
};

class Sweet : public Dish {
    int pieces;

public:
    Sweet(int p) : pieces(p) {}
    int cost() const override { return 25 * pieces - (pieces >= 4 ? 10 : 0); }
};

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
