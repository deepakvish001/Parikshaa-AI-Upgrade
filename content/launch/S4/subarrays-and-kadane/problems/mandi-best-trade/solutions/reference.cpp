#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n);
    for (auto& x : p) cin >> x;
    // Buy on day a, sell on day b > a: p[b] - p[a] is the sum of the daily changes
    // p[i] - p[i - 1] for i = a + 1 .. b. The best trade is the best block of changes (Kadane).
    // cur = best profit of a trade that sells on day i. Not trading earns 0, so best starts at 0.
    long long best = 0;
    long long cur = 0;
    for (int i = 1; i < n; i++) {
        long long d = p[i] - p[i - 1];
        if (cur < 0) {
            // Every earlier buy day loses money by now: buy on day i - 1 instead (start fresh).
            cur = d;  // viz: fresh
        } else {
            // Keep the same buy day; today's change is added to its profit.
            cur += d;  // viz: extend
        }
        if (cur > best) {
            best = cur;  // viz: better
        }
    }
    cout << best << "\n";
    return 0;
}
