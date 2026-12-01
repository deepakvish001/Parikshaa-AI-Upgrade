#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Sweet numbers go up to 10^9, so give each different sweet a small id 0..k-1 first.
    vector<int> vals(a.begin(), a.end());
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    int k = vals.size();   // how many different sweets the whole row sells
    vector<int> id(n);
    for (int i = 0; i < n; i++) id[i] = lower_bound(vals.begin(), vals.end(), a[i]) - vals.begin();
    vector<int> cnt(k, 0);   // cnt[s] = stalls of the block that sell sweet s
    int have = 0;            // sweets with cnt >= 1, like the size of a map that erases zeros
    int bestLen = n + 1, bestL = 0, l = 0;
    for (int r = 0; r < n; r++) {
        if (cnt[id[r]]++ == 0) have++;
        // While the block a[l..r] has all k sweets, record it and drop its first stall.
        while (have == k) {
            if (r - l + 1 < bestLen) {
                bestLen = r - l + 1;
                bestL = l;   // viz: better
            }
            if (--cnt[id[l]] == 0) {
                have--;   // viz: lost
            }
            l++;
        }
    }
    cout << bestL + 1 << ' ' << bestL + bestLen << '\n';
    return 0;
}
