#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    // d counts flips: d[l] += 1, d[r + 1] -= 1. n + 2 boxes, because r + 1 can be n + 1.
    vector<int> d(n + 2, 0);
    for (int j = 0; j < m; j++) {
        int l, r;
        cin >> l >> r;
        d[l] += 1;
        d[r + 1] -= 1;  // viz: flip
    }
    // run = how many switches cover bulb i (at most 10^5). An odd count leaves the bulb on.
    int on = 0, run = 0;
    for (int i = 1; i <= n; i++) {
        run += d[i];
        int lit = run % 2;
        on += lit;  // viz: bulb
    }
    cout << on << "\n";
    return 0;
}
