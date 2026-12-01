#include <bits/stdc++.h>
using namespace std;

// Mistake: makes r - l ones instead of r - l + 1, so bit r is never flipped (and for l = r nothing flips).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    for (int k = 0; k < q; k++) {
        unsigned long long x;
        int l, r;
        cin >> x >> l >> r;
        unsigned long long mask = ((1ULL << (r - l)) - 1) << l;
        cout << (x ^ mask) << "\n";
    }
    return 0;
}
