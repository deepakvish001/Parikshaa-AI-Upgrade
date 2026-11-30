#include <bits/stdc++.h>
using namespace std;

struct Item {
    string name;
    int price;
};

// Keep the index of the cheapest record. Strict < keeps the first one on a tie.
int cheapestIndex(const vector<Item>& cart) {
    int best = 0;
    for (int i = 1; i < (int)cart.size(); i++) {
        int cur = cart[i].price;
        int bestPrice = cart[best].price;
        if (cur < bestPrice) {  // viz: check
            best = i;  // viz: move
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Item> cart(n);
    for (int i = 0; i < n; i++) cin >> cart[i].name >> cart[i].price;
    int b = cheapestIndex(cart);
    cout << cart[b].name << ' ' << cart[b].price << '\n';  // viz: print
    return 0;
}
