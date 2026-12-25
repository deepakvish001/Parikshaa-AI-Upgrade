#include <algorithm>
#include <functional>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

// Write the class Shop here.
class Shop {
public:
    void flat(long long x) {}
    void frozen() {}
    void live() {}
    void chain(int i, int j) {}
    void first(long long k, int i) {}
    void copyOf(int i) {}
    void setRate(int p) {}
    long long bill(int i, long long price) { return price; }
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
