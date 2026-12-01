#include <bits/stdc++.h>
using namespace std;

// Mistake: the check places the next cow only when the gap is strictly more than d (> instead of >=).
// So "d works" really means "d + 1 works", and the answer printed is 1 too small.
int cows_that_fit(const vector<long long>& x, int c, long long d) {
    int placed = 1;
    long long last = x[0];
    for (size_t i = 1; i < x.size(); i++) {
        if (x[i] - last > d) {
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
    long long lo = 0, hi = (x[n - 1] - x[0]) / (c - 1), ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (cows_that_fit(x, c, mid) >= c) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    cout << ans << '\n';
    return 0;
}
