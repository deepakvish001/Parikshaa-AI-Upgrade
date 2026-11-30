#include <bits/stdc++.h>
using namespace std;

// Bug: flips only the single most negative entry. A long block of negative entries can lower
// the total much more than any 1 entry does, so flipping that block wins.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    long long total = 0, low = LLONG_MAX;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        total += a[i];
        low = min(low, a[i]);
    }
    long long ans = low < 0 ? total - 2 * low : total;
    cout << ans << '\n';
    return 0;
}
