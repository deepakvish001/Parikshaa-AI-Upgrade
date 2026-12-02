#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int t = 0; t < q; t++) {
        int w;
        long long u;
        cin >> w >> u;
        // 1LL, not 1: with w = 32, the int shift 1 << 32 is undefined behaviour.
        long long full = (1LL << w) - 1;  // w ones: 255, 65535 or 4294967295
        long long s;
        // Bits are numbered from 0. The sign bit is bit w - 1, worth -2^(w - 1) in two's complement.
        if ((u >> (w - 1)) & 1) {
            s = u - (1LL << w);  // viz: neg
        } else {
            s = u;  // viz: pos
        }
        // ~u would flip all 64 bits of the long long, so XOR with w ones flips only the w bits.
        long long v = u ^ full;  // viz: flip
        out += to_string(s);
        out += ' ';
        out += to_string(v);
        out += '\n';
    }
    cout << out;
    return 0;
}
