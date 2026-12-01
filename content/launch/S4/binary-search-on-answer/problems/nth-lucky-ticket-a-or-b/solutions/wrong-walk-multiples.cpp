#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: walks the multiples of a and of b in increasing order, like merging 2
// sorted lists, and stops at the n-th lucky ticket. That is O(n) per round: 10^9 steps for n = 10^9.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long n, a, b;
        cin >> n >> a >> b;
        long long x = a, y = b, cur = 0;
        for (long long seen = 0; seen < n; seen++) {
            cur = min(x, y);
            if (x == cur) x += a;
            if (y == cur) y += b;   // a ticket on both lists is 1 ticket
        }
        cout << cur << '\n';
    }
    return 0;
}
