#include <bits/stdc++.h>
using namespace std;

// Tempting: the variable window from the sliding-window chapter. Grow r, and while the total
// is over S, drop days from the left. It is right only when no day is negative: with a
// negative day, dropping a day can make the total larger, and a stretch that went over S
// can come back under it after a negative day, so the window gives up on starts too early.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long sum = 0;
    int l = 0, ans = 0;
    for (int r = 0; r < n; r++) {
        sum += a[r];
        while (sum > S && l <= r) {
            sum -= a[l];
            l++;
        }
        ans = max(ans, r - l + 1);
    }
    cout << ans << '\n';
    return 0;
}
