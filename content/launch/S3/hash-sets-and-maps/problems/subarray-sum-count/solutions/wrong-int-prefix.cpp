#include <bits/stdc++.h>
using namespace std;

// Bug: each day fits in int, so the running total is kept in int too. After a few thousand big
// days it passes 2^31 - 1 and wraps around, and the map compares wrong totals.
int main() {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    unordered_map<long long, long long> seen;
    seen[0] = 1;
    int pre = 0;
    long long ans = 0;
    for (int r = 0; r < n; r++) {
        int x;
        if (scanf("%d", &x) != 1) return 0;
        pre += x;
        auto it = seen.find(pre - k);
        if (it != seen.end()) ans += it->second;
        seen[pre]++;
    }
    printf("%lld\n", ans);
    return 0;
}
