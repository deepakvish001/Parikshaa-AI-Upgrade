#include <bits/stdc++.h>
using namespace std;

// Mistake: XORs every number from l to r one by one. Correct, but a range can hold 10^18
// numbers, which no computer walks in 1 second.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long l, r;
        cin >> l >> r;
        long long ans = 0;
        for (long long x = l; x <= r; x++) ans ^= x;
        cout << ans << "\n";
    }
    return 0;
}
