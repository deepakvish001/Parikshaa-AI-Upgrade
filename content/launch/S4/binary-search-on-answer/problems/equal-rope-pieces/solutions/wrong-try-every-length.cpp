#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every length x = 1, 2, 3, ... and counts all the pieces for each,
// stopping when a length gives fewer than k. That is O(answer * n): with 10^5 coils and an
// answer near 10^6 it is about 10^11 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> L(n);
    for (auto& x : L) cin >> x;
    long long ans = 0;
    for (long long x = 1;; x++) {
        long long cnt = 0;
        for (long long len : L) cnt += len / x;
        if (cnt < k) break;
        ans = x;
    }
    cout << ans << '\n';
    return 0;
}
