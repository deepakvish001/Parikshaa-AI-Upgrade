#include <bits/stdc++.h>
using namespace std;

// Members are 1..n. Return the fewest friend pairs.
int fewestPairs(int n, int k, const vector<pair<int, int>>& pairs) {
    vector<int> odd(n + 1, 0);
    for (auto [u, v] : pairs) {
        odd[u] ^= 1;
        odd[v] ^= 1;  // viz: pair
    }
    int half = accumulate(odd.begin(), odd.end(), 0) / 2;
    int m = pairs.size();
    if (k % 4 == 2) return 0;
    if (k % 4 == 0) return m % 2;
    if (k % 4 == 3 || (m - half) % 2 == 0) return half;
    return half > 0 ? half + 1 : 3;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T;
    cin >> T;
    while (T--) {
        int n, k, m;
        cin >> n >> k >> m;
        vector<pair<int, int>> pairs(m);
        for (auto& [u, v] : pairs) cin >> u >> v;
        cout << fewestPairs(n, k, pairs) << '\n';
    }
    return 0;
}
