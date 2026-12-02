#include <bits/stdc++.h>
using namespace std;

// Slow idea: for every first day, walk right through the sorted distinct days while the missing
// days still fit in k. Correct, but with a large k every walk reaches the end: about n^2 / 2 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> d(n);
    for (auto &x : d) cin >> x;
    sort(d.begin(), d.end());
    d.erase(unique(d.begin(), d.end()), d.end());
    long long m = d.size(), best = 0;
    for (long long l = 0; l < m; l++) {
        long long used = 0, r = l;
        while (r + 1 < m && used + (d[r + 1] - d[r] - 1) <= k) {
            used += d[r + 1] - d[r] - 1;
            r++;
        }
        best = max(best, r - l + 1);
    }
    cout << best + k << '\n';
    return 0;
}
