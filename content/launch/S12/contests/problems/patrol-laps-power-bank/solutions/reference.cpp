#include <bits/stdc++.h>
using namespace std;

// Return the charge after k laps.
long long chargeAfterLaps(int n, long long c, long long e, long long k, const vector<long long>& a) {
    long long low = 0, high = c, first = e, total = 0;
    for (long long v : a) {
        low = min(c, max(0LL, low + v));
        high = min(c, max(0LL, high + v));
        first = min(c, max(0LL, first + v));  // viz: stretch
        total += v;
    }
    if (total != 0 && k - 1 > c / llabs(total)) return total > 0 ? high : low;
    return min(high, max(low, first + (k - 1) * total));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long c, e, k;
    cin >> n >> c >> e >> k;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    cout << chargeAfterLaps(n, c, e, k, a) << '\n';
    return 0;
}
