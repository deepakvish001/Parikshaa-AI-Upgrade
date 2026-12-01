#include <bits/stdc++.h>
using namespace std;

// SLOW: for every player as the least fit member, collects the runs of all fitter players and picks
// the k largest with nth_element. Correct, but O(n^2): about 6 * 10^9 steps for 8 * 10^4 players.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<long long> r(n), f(n);
        for (int i = 0; i < n; i++) cin >> r[i] >> f[i];
        long long best = 0;
        vector<long long> pool;
        for (int i = 0; i < n; i++) {
            pool.clear();
            for (int j = 0; j < n; j++)
                if (f[j] >= f[i]) pool.push_back(r[j]);
            int take = min(k, (int)pool.size());
            nth_element(pool.begin(), pool.begin() + (take - 1), pool.end(), greater<long long>());
            long long total = 0;
            for (int j = 0; j < take; j++) total += pool[j];
            best = max(best, total * f[i]);
        }
        cout << best << '\n';
    }
    return 0;
}
