#include <bits/stdc++.h>
using namespace std;

// Slow idea: keep a pointer into every row (one per main dish). For each of the k steps,
// scan all n rows to find the cheapest next combo. O(n * k): with n = 30000 and k = 200000
// that is 6 * 10^9 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<long long> a(n), b(m);
    for (auto& x : a) cin >> x;
    for (auto& x : b) cin >> x;
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    vector<int> ptr(n, 0);
    long long ans = -1;
    for (long long taken = 1; taken <= k; taken++) {
        int best = -1;
        for (int i = 0; i < n; i++) {
            if (ptr[i] < m && (best < 0 || a[i] + b[ptr[i]] < a[best] + b[ptr[best]])) best = i;
        }
        ans = a[best] + b[ptr[best]];
        ptr[best]++;
    }
    cout << ans << '\n';
    return 0;
}
