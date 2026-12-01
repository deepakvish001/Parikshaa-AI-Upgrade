#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries x = 1, 2, 3, ... while the bar can still be cut into k + 1 parts
// of sweetness at least x, and prints the last x that worked. O(answer * n): about 10^5 * 10^9 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> s(n);
    for (auto &v : s) cin >> v;
    long long best = 0;
    for (long long x = 1;; x++) {
        long long cnt = 0, cur = 0;
        for (long long v : s) {
            cur += v;
            if (cur >= x) {
                cnt++;
                cur = 0;
            }
        }
        if (cnt < k + 1) break;
        best = x;
    }
    cout << best << '\n';
    return 0;
}
