#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: from every start minute it walks right, keeping the highest and lowest
// reading, until the spread passes k. When the readings are steady the walks are long: about
// n^2 / 2 = 2 * 10^10 steps for 2 * 10^5 minutes.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    int best = 0;
    for (int i = 0; i < n; i++) {
        int hi = t[i], lo = t[i], j = i;
        while (j < n) {
            hi = max(hi, t[j]);
            lo = min(lo, t[j]);
            if (hi - lo > k) break;
            j++;
        }
        best = max(best, j - i);
    }
    cout << best << '\n';
    return 0;
}
