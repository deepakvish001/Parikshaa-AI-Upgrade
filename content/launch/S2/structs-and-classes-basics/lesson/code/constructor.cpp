#include <bits/stdc++.h>
using namespace std;

struct Item {
    string name;
    long long price;   // in rupees
    int qty;

    // Constructor: one line makes a complete item.
    Item(string n, long long p, int q) {
        name = n;
        price = p;
        qty = q;
    }

    // A small function that belongs to the record.
    long long cost() const {
        return price * qty;
    }
};

int main() {
    Item rice("rice", 60, 5);
    Item pen("pen", 10, 12);
    cout << rice.name << ' ' << rice.cost() << '\n';
    cout << pen.name << ' ' << pen.cost() << '\n';
    return 0;
}
