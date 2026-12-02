#include <bits/stdc++.h>
using namespace std;

// Mistake: reverses only the bits that are "used", stopping when x becomes 0. The leading zeros
// of the 32-bit code are never counted, so 1 gives 1 instead of 2147483648.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    for (int t = 0; t < q; t++) {
        unsigned int x;
        cin >> x;
        unsigned int y = 0;
        while (x > 0) {
            y = (y << 1) | (x & 1u);
            x >>= 1;
        }
        cout << y << '\n';
    }
    return 0;
}
