#include <bits/stdc++.h>
using namespace std;

// Bug: sorts the days but keeps the repeats. A day written twice is counted as 2 present days, and
// the missing-day count (d[r] - d[l]) - (r - l) comes out too small.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> d(n);
    for (auto &x : d) cin >> x;
    sort(d.begin(), d.end());
    long long best = 0, l = 0;
    for (long long r = 0; r < n; r++) {
        while ((d[r] - d[l]) - (r - l) > k) l++;
        best = max(best, r - l + 1);
    }
    cout << best + k << '\n';
    return 0;
}
