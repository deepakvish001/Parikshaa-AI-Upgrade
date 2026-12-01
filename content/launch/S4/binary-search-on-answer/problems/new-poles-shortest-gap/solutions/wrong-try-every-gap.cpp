#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries x = 1, 2, 3, ... and stops at the first x that needs at most k poles.
// That is O(answer * n): with 10^5 poles and an answer near 2 * 10^9 it never finishes.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    for (long long x = 1;; x++) {
        long long c = 0;
        for (int i = 0; i + 1 < n; i++) c += (p[i + 1] - p[i] - 1) / x;
        if (c <= k) {
            cout << x << '\n';
            return 0;
        }
    }
}
