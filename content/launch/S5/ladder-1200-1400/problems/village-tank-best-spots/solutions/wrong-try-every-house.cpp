#include <bits/stdc++.h>
using namespace std;

// Correct but slow: for each axis, tries the coordinate of every house as the tank coordinate
// and adds up the distances. About 2 * n * n = 3.2 * 10^9 steps for n = 4 * 10^4.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    long long total = 0, ways = 1;
    for (auto* a : {&x, &y}) {
        vector<long long>& v = *a;
        long long best = LLONG_MAX, lo = LLONG_MAX, hi = LLONG_MIN;
        for (int c = 0; c < n; c++) {
            long long s = 0;
            for (int i = 0; i < n; i++) s += llabs(v[i] - v[c]);
            if (s < best) {
                best = s;
                lo = hi = v[c];
            } else if (s == best) {
                lo = min(lo, v[c]);
                hi = max(hi, v[c]);
            }
        }
        total += best;
        ways *= hi - lo + 1;
    }
    cout << total << " " << ways << "\n";
    return 0;
}
