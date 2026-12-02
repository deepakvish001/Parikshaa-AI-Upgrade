#include <bits/stdc++.h>
using namespace std;

// Mistake: __builtin_ctz takes an unsigned int, so the 64-bit x is cut to its low 32 bits. When the
// lowest lit bulb is at 32 or above those bits are all 0, and ctz of 0 is undefined behaviour.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    for (int k = 0; k < q; k++) {
        long long x;
        cin >> x;
        long long low = x & -x;
        int i = __builtin_ctz(x);
        cout << low << " " << i << "\n";
    }
    return 0;
}
