#include <bits/stdc++.h>
using namespace std;

int n, k;
vector<long long> P;  // P[i] = p[1] + ... + p[i], up to 2 * 10^14 in size

// Is there a stretch of at least k days with average >= m? Subtract m from every day: then we
// need a stretch of at least k days with total >= 0. With Q[i] = P[i] - m * i, the days
// j + 1 .. i total Q[i] - Q[j], so we need Q[i] >= min(Q[0..i - k]) for some i >= k.
bool reachable(long long m) {
    long long low = LLONG_MAX;
    for (int i = k; i <= n; i++) {
        long long j = i - k;
        low = min(low, P[j] - m * j);       // m and j are long long: no int overflow
        if (P[i] - m * i >= low) return true;
    }
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n >> k;
    vector<long long> p(n + 1);
    P.assign(n + 1, 0);
    long long lo = LLONG_MAX, hi = LLONG_MIN;
    for (int i = 1; i <= n; i++) {
        cin >> p[i];
        P[i] = P[i - 1] + p[i];
        lo = min(lo, p[i]);
        hi = max(hi, p[i]);
    }
    // Every average lies between the smallest and the largest day, and lo always works.
    long long ans = lo;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;  // hi - lo >= 0, so this rounds down
        if (reachable(mid)) {
            ans = mid;
            lo = mid + 1;  // viz: yes
        } else {
            hi = mid - 1;  // viz: no
        }
    }
    cout << ans << "\n";  // viz: done
    return 0;
}
