#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);   // a[0..n-1]: the number on each card
    for (auto &x : a) cin >> x;
    // plus  = best score of a block that ends at card i, where card i gets a + sign
    // minus = best score of a block that ends at card i, where card i gets a - sign
    long long plus = a[0];        // the only block that ends at card 0 is [card 0], with a +
    long long minus = LLONG_MIN;  // a block cannot start with a -, so card 0 never gets a -
    long long best = a[0];
    for (int i = 1; i < n; i++) {
        // card i gets +: it starts a new block, or it follows a card that got a -
        // card i gets -: it must follow a card that got a +
        long long newPlus = a[i] + max(minus, 0LL);
        minus = plus - a[i];
        plus = newPlus;
        best = max({best, plus, minus});   // viz: card
    }
    cout << best << '\n';
    return 0;
}
