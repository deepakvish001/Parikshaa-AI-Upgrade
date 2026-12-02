#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const uint32_t ODD = 0xAAAAAAAAu;   // bits 1, 3, 5, ..., 31 (bits are numbered from 0)
    const uint32_t EVEN = 0x55555555u;  // bits 0, 2, 4, ..., 30
    int q;
    cin >> q;
    string out;
    for (int t = 0; t < q; t++) {
        unsigned long long in;
        cin >> in;
        // An unsigned type: >> fills with 0, and << drops whatever passes bit 31.
        uint32_t x = (uint32_t)in;
        uint32_t odd_part = x & ODD;
        uint32_t even_part = x & EVEN;  // viz: split
        uint32_t y = (odd_part >> 1) | (even_part << 1);  // viz: join
        out += to_string(y);
        out += '\n';
    }
    cout << out;
    return 0;
}
