#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int t = 0; t < q; t++) {
        unsigned long long in;
        cin >> in;
        // Unsigned 32 bits: >> fills with 0 and << drops what passes bit 31.
        // Bits are numbered from 0; reversing sends bit i to bit 31 - i, in 5 rounds of swaps.
        uint32_t y = (uint32_t)in;
        y = ((y >> 1) & 0x55555555u) | ((y & 0x55555555u) << 1);  // viz: s1
        y = ((y >> 2) & 0x33333333u) | ((y & 0x33333333u) << 2);  // viz: s2
        y = ((y >> 4) & 0x0F0F0F0Fu) | ((y & 0x0F0F0F0Fu) << 4);  // viz: s4
        y = ((y >> 8) & 0x00FF00FFu) | ((y & 0x00FF00FFu) << 8);  // viz: s8
        y = (y >> 16) | ((y & 0x0000FFFFu) << 16);  // viz: s16
        out += to_string(y);
        out += '\n';
    }
    cout << out;
    return 0;
}
