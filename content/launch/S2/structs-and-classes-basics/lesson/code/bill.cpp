#include <bits/stdc++.h>
using namespace std;

struct Item {
    string name;
    long long price;
    int qty;
};

// The whole bill. const & : read the list without copying it.
long long billTotal(const vector<Item>& cart) {
    long long total = 0;
    for (const Item& it : cart) total += it.price * it.qty;
    return total;
}

int main() {
    int n;
    cin >> n;
    vector<Item> cart(n);
    for (Item& it : cart) cin >> it.name >> it.price >> it.qty;
    cout << "total " << billTotal(cart) << '\n';
    return 0;
}
