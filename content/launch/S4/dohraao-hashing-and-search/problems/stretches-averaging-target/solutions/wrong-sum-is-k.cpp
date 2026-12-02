#include <bits/stdc++.h>
using namespace std;

// Bug: reads "average k" as "total k" and counts the stretches whose plain total is k, with the
// usual map of running totals. It never subtracts k from each trip.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    unordered_map<long long, long long> seen;
    seen.reserve(2 * n + 2);
    seen[0] = 1;
    long long total = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        total += x;
        auto it = seen.find(total - k);
        if (it != seen.end()) ans += it->second;
        seen[total]++;
    }
    cout << ans << '\n';
    return 0;
}
