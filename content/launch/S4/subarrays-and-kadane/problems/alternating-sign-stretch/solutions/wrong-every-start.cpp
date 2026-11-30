#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every start l and walks r to the right with the signed score.
// That is n (n + 1) / 2 blocks, about 2 * 10^10 steps for 2 * 10^5 cards.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long best = LLONG_MIN;
    for (int l = 0; l < n; l++) {
        long long s = 0, sign = 1;
        for (int r = l; r < n; r++) {
            s += sign * a[r];
            sign = -sign;
            best = max(best, s);
        }
    }
    cout << best << '\n';
    return 0;
}
