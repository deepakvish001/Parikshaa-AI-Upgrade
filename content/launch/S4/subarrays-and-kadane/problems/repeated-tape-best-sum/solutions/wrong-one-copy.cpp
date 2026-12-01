#include <bits/stdc++.h>
using namespace std;

// Bug: runs Kadane on 1 copy only and adds (k - 1) full copies when a copy is worth more
// than 0. It never sees a piece that wraps from the end of one copy into the start of the
// next, so a good end and a good start of the pattern are never joined.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> v(n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        cin >> v[i];
        total += v[i];
    }
    long long cur = 0, best1 = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        cur = (cur > 0) ? cur + v[i] : v[i];
        best1 = max(best1, cur);
    }
    long long ans = best1;
    if (total > 0) ans = best1 + (k - 1) * total;
    cout << ans << '\n';
    return 0;
}
