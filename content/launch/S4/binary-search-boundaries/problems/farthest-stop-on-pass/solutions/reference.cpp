#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> f(n + 1, 0);   // f[i] = fare from stop i to stop i + 1, i = 1..n - 1
    for (int i = 1; i < n; i++) cin >> f[i];
    // p[i] = fare from stop 1 to stop i, so the fare from l to r is p[r] - p[l]
    vector<long long> p(n + 1, 0);
    for (int i = 2; i <= n; i++) {
        p[i] = p[i - 1] + f[i - 1];   // viz: prefix
    }
    string out;
    while (q--) {
        int l;
        long long b;
        cin >> l >> b;
        long long lim = p[l] + b;   // stop r is reachable when p[r] <= lim
        // last true on r in l..n: p[r] <= lim is true, ..., true, false, ... (true at r = l)
        int lo = l, hi = n, ans = l;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (p[mid] <= lim) { ans = mid; lo = mid + 1; }
            else hi = mid - 1;
        }
        out += to_string(ans);   // viz: rider
        out += '\n';
    }
    cout << out;
    return 0;
}
