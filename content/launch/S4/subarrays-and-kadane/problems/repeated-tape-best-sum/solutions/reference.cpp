#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> v(n);
    long long total = 0;   // the value of 1 full copy of the pattern
    for (int i = 0; i < n; i++) {
        cin >> v[i];
        total += v[i];
    }
    // Kadane on 1 copy when k = 1, else on 2 copies in a row: the best piece of 2 copies may
    // wrap from the end of one copy into the start of the next.
    int cells = (k == 1) ? n : 2 * n;
    long long cur = 0, best2 = LLONG_MIN;   // LLONG_MIN: a piece has at least 1 strip
    for (int i = 0; i < cells; i++) {
        long long x = v[i % n];
        cur = (cur > 0) ? cur + x : x;   // extend, or start fresh at this strip
        best2 = max(best2, cur);   // viz: cell
    }
    long long ans = best2;
    if (k >= 2 && total > 0) {
        ans = best2 + (k - 2) * total;   // viz: repeat
    }
    cout << ans << '\n';
    return 0;
}
