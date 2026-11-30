#include <bits/stdc++.h>
using namespace std;

struct Item {
    string name;
    int price;
};

// Return the index of the item with the lowest price.
// On a tie, return the index of the first such item.
int cheapestIndex(const vector<Item>& cart) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Item> cart(n);
    for (int i = 0; i < n; i++) cin >> cart[i].name >> cart[i].price;
    int b = cheapestIndex(cart);
    cout << cart[b].name << ' ' << cart[b].price << '\n';
    return 0;
}
