#include <bits/stdc++.h>
using namespace std;

// Mistake: starts a fresh block when the running total is <= 0 instead of < 0. A total of
// exactly 0 is dropped together with its days, so a block that could be longer is cut short.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n);
    for (auto& x : p) cin >> x;
    long long cur = p[0], best = p[0];
    int curLen = 1, bestLen = 1;
    for (int i = 1; i < n; i++) {
        if (cur > 0) {
            cur += p[i];
            curLen++;
        } else {
            cur = p[i];
            curLen = 1;
        }
        if (cur > best || (cur == best && curLen > bestLen)) {
            best = cur;
            bestLen = curLen;
        }
    }
    cout << best << " " << bestLen << "\n";
    return 0;
}
