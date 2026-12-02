#include <bits/stdc++.h>
using namespace std;

// Mistake: __builtin_popcount takes an unsigned int, so the 64-bit a ^ b is cut to its low 32 bits and
// every difference in bits 32 to 62 is not counted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    for (int k = 0; k < q; k++) {
        long long a, b;
        cin >> a >> b;
        long long x = a ^ b;
        int d = __builtin_popcount(x);
        int j = x == 0 ? -1 : __builtin_ctzll(x);
        cout << d << " " << j << "\n";
    }
    return 0;
}
