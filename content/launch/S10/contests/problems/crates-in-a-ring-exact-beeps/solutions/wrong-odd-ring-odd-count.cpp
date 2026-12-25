#include <bits/stdc++.h>
using namespace std;

// Return the crates 1..n in ring order with exactly k odd-sum pairs, or an empty vector.
vector<int> beepRing(int n, int k) {
    vector<int> order;
    if (k % 2) {
        if (n % 2 == 0 || k > n) return order;
        k++;
    }
    if (k < 2 || k > n) return order;
    if (k > 2 * (n / 2)) k = 2 * (n / 2);
    for (int x = 1; x <= k - 2; x++) order.push_back(x);  // viz: mix
    for (int x = k - 1; x <= n; x += 2) order.push_back(x);  // viz: odd
    for (int x = k; x <= n; x += 2) order.push_back(x);  // viz: even
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<int> order = beepRing(n, k);
        if (order.empty()) cout << -1;
        for (size_t i = 0; i < order.size(); i++) cout << (i ? " " : "") << order[i];
        cout << '\n';
    }
    return 0;
}
