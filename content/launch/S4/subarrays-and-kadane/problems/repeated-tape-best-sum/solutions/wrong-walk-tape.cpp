#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: runs Kadane over the whole roll, all k * n strips, reading strip i
// as v[i % n]. With k up to 10^9 and n up to 10^5 that is up to 10^14 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    long long cur = 0, best = LLONG_MIN;
    for (long long c = 0; c < k; c++) {
        for (int i = 0; i < n; i++) {
            cur = (cur > 0) ? cur + v[i] : v[i];
            best = max(best, cur);
        }
    }
    cout << best << '\n';
    return 0;
}
