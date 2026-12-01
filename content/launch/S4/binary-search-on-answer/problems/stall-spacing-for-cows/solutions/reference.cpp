#include <bits/stdc++.h>
using namespace std;

// Greedy check: the first cow takes the first stall; each next cow takes the first stall
// at least d metres after the last cow. Stop as soon as c cows have a stall.
int cows_that_fit(const vector<long long>& x, int c, long long d) {
    int placed = 1;
    long long last = x[0];
    for (size_t i = 1; i < x.size(); i++) {
        if (x[i] - last >= d) {
            placed++;
            last = x[i];
            if (placed == c) break;
        }
    }
    return placed;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<long long> x(n);
    for (auto& v : x) cin >> v;
    sort(x.begin(), x.end());
    // Last true: the largest d for which c cows fit. d = 0 always works.
    long long lo = 0, hi = (x[n - 1] - x[0]) / (c - 1);
    long long ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        int placed = cows_that_fit(x, c, mid);
        if (placed >= c) {
            ans = mid;   // viz: works
            lo = mid + 1;
        } else {
            hi = mid - 1;   // viz: fails
        }
    }
    cout << ans << '\n';   // viz: answer
    return 0;
}
