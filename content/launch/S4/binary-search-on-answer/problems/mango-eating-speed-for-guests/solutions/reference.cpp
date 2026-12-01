#include <bits/stdc++.h>
using namespace std;

// Hours to peel every crate at speed s: a crate of x mangoes takes ceil(x / s) hours.
// The total can reach 5 * 10^13 at s = 1, so it is a long long, and we stop once it passes h.
long long hoursAt(const vector<long long>& a, long long s, long long h) {
    long long total = 0;
    for (long long x : a) {
        total += (x + s - 1) / s;
        if (total > h) return total;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long h;
    cin >> n >> h;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    // Decision: can every crate be peeled in h hours at speed s? If s works, s + 1 works too.
    // lo = 1 is the slowest speed; hi = max(a) always works, because then each crate takes 1 hour and n <= h.
    long long lo = 1, hi = *max_element(a.begin(), a.end());
    long long ans = hi;  // viz: range
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long hours = hoursAt(a, mid, h);  // viz: mid
        if (hours <= h) {
            ans = mid;
            hi = mid - 1;  // viz: yes
        } else {
            lo = mid + 1;  // viz: no
        }
    }
    cout << ans << "\n";
    return 0;
}
