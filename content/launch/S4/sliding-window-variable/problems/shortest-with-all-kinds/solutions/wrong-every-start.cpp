#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every first stall l it walks right with a fresh set until the
// block has all k sweets. When one sweet is sold only at the last stall, every l walks to
// the end: about n^2 / 2 = 5 * 10^9 set insertions for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int k = unordered_set<int>(a.begin(), a.end()).size();
    int bestLen = n + 1, bestL = 0;
    for (int l = 0; l < n; l++) {
        unordered_set<int> seen;
        for (int r = l; r < n; r++) {
            seen.insert(a[r]);
            if ((int)seen.size() == k) {
                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
                break;
            }
        }
    }
    cout << bestL + 1 << ' ' << bestL + bestLen << '\n';
    return 0;
}
