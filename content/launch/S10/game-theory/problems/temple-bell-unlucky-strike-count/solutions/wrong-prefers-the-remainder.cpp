#include <bits/stdc++.h>
using namespace std;

// Return the smallest winning number of strikes for n, or 0.
long long smallestStrike(long long k, long long m, long long n) {
    bool two = 2 * m <= k;
    long long period = two ? k + m + 1 : m;
    long long r = n % period;  // viz: day
    if (r == 0 || (two && r == m)) return 0;
    if (r <= k && r != m && r <= n) return r;
    long long best = 0;
    for (int i = 0; i < (two ? 2 : 1); i++) {
        long long t = i == 0 ? 0 : m;
        long long s = ((r - t) % period + period) % period;
        if (s >= 1 && s <= k && s != m && s <= n && (best == 0 || s < best)) best = s;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long k, m, n;
    int q;
    cin >> k >> m >> q;
    while (q--) {
        cin >> n;
        cout << smallestStrike(k, m, n) << '\n';
    }
    return 0;
}
