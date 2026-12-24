#include <bits/stdc++.h>
using namespace std;

// price[0] is spot 1. Change the list and return the number of swaps.
int oneRound(vector<int>& price) {
    int n = price.size(), swaps = 0;
    for (int i = n / 2 - 1; i >= 0; i--) {
        int c = 2 * i + 1;  // viz: look
        if (c + 1 < n && price[c + 1] < price[c]) c++;
        if (price[c] < price[i]) {
            swap(price[i], price[c]);  // viz: swap
            swaps++;
        }
    }
    return swaps;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> price(n);
    for (int& v : price) cin >> v;
    cout << oneRound(price) << '\n';
    for (int v : price) cout << v << ' ';
    cout << '\n';
    return 0;
}
