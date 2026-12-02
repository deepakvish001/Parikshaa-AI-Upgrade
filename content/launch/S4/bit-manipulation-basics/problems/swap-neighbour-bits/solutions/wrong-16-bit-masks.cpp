#include <bits/stdc++.h>
using namespace std;

// Mistake: writes the masks with 4 hex digits, 0xAAAA and 0x5555, which cover only bits 0..15.
// Every seat pair in bits 16..31 is lost.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    for (int t = 0; t < q; t++) {
        unsigned int x;
        cin >> x;
        unsigned int y = ((x & 0xAAAAu) >> 1) | ((x & 0x5555u) << 1);
        cout << y << '\n';
    }
    return 0;
}
