#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every start l it extends the stretch with a running OR and adds
// it up. That is n(n + 1) / 2 steps, about 8.5 * 10^9 for 1.3 * 10^5 boards.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long total = 0;
    for (int l = 0; l < n; l++) {
        long long cur = 0;
        for (int r = l; r < n; r++) {
            cur |= a[r];
            total += cur;
        }
    }
    cout << total << '\n';
    return 0;
}
