#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every start it builds a fresh colour count and extends the block until a
// colour passes k. When k is large the blocks are long: about 2 * 10^10 map steps for 2 * 10^5 bangles.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> c(n);
    for (auto &x : c) cin >> x;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        unordered_map<int, int> cnt;
        for (int j = i; j < n; j++) {
            if (++cnt[c[j]] > k) break;
            total++;
        }
    }
    cout << total << '\n';
    return 0;
}
