#include <algorithm>
#include <functional>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Shop {
    using Offer = function<long long(long long)>;
    vector<Offer> offers{Offer()};
    int rate = 0;

    static Offer percentOff(int p) {
        return [p](long long price) { return price - price * p / 100; };
    }

public:
    void flat(long long x) {
        offers.push_back([x](long long price) { return max(0LL, price - x); });
    }
    void frozen() { offers.push_back(percentOff(rate)); }
    void live() {
        const int& now = rate;
        offers.push_back([&now](long long price) { return price - price * now / 100; });
    }
    void chain(int i, int j) {
        Offer a = offers[i], b = offers[j];
        offers.push_back([a, b](long long price) { return b(a(price)); });
    }
    void first(long long k, int i) {
        Offer inner = offers[i];
        offers.push_back([inner, left = k](long long price) mutable {
            if (left == 0) return price;
            left--;
            return inner(price);
        });
    }
    void copyOf(int i) {
        Offer same = offers[i];
        offers.push_back(same);
    }
    void setRate(int p) { rate = p; }
    long long bill(int i, long long price) {
        vector<Offer> list = offers;
        long long paid = list[i](price);
        offers = list;
        return paid;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    Shop shop;
    while (q--) {
        string op;
        cin >> op;
        if (op == "frozen") {
            shop.frozen();
        } else if (op == "live") {
            shop.live();
        } else if (op == "chain") {
            int i, j;
            cin >> i >> j;
            shop.chain(i, j);
        } else if (op == "first") {
            long long k;
            int i;
            cin >> k >> i;
            shop.first(k, i);
        } else if (op == "bill") {
            int i;
            long long price;
            cin >> i >> price;
            cout << shop.bill(i, price) << '\n';
        } else {
            long long x;
            cin >> x;
            if (op == "flat") shop.flat(x);
            else if (op == "copy") shop.copyOf(static_cast<int>(x));
            else shop.setRate(static_cast<int>(x));
        }
    }
    return 0;
}
