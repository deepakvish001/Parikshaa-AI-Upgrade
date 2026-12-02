#include <bits/stdc++.h>
using namespace std;

// Mistake: __builtin_clz takes an unsigned int, so the 64-bit x is cut to its low 32 bits. An ID of
// 2^32 or more gets the width of its low half, and when that half is 0, clz of 0 is undefined behaviour.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    for (int k = 0; k < q; k++) {
        long long x;
        cin >> x;
        int w = x == 0 ? 0 : 32 - __builtin_clz(x);
        cout << w - 1 << " " << w << "\n";
    }
    return 0;
}
