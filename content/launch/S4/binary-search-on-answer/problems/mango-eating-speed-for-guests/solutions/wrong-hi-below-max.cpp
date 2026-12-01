#include <bits/stdc++.h>
using namespace std;

// Mistake: sets hi = max(a) - 1, thinking "at speed max(a) every crate takes 1 hour, so a smaller
// speed must be enough". When h = n, only max(a) works, and this prints max(a) - 1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long h;
    cin >> n >> h;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long lo = 1, hi = *max_element(a.begin(), a.end()) - 1;
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long hours = 0;
        for (long long x : a) hours += (x + mid - 1) / mid;
        if (hours <= h) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << "\n";
    return 0;
}
