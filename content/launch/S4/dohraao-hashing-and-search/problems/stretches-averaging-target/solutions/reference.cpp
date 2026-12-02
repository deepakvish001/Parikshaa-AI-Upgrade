#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    // total = (a[0] - k) + ... + (a[i] - k). A stretch averages exactly k when its shifted total is 0,
    // that is, when the running total at its last trip equals the running total just before its first.
    unordered_map<long long, long long> seen;
    seen.reserve(2 * n + 2);
    seen[0] = 1;   // before trip 1 the running total is 0
    long long total = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        total += a[i] - k;
        long long before = seen[total];
        ans += before;   // viz: trip
        seen[total] = before + 1;
    }
    cout << ans << '\n';
    return 0;
}
