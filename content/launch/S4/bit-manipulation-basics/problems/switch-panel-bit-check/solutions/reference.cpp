#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long x;  // up to 2^63 - 1, so it needs 64 bits
    int q;
    cin >> x >> q;
    string out;
    for (int t = 0; t < q; t++) {
        int i;
        cin >> i;
        // Shift x itself (a 64-bit value) right by i; bit i lands in place 0.
        long long shifted = x >> i;
        long long bit = shifted & 1;  // viz: check
        out += (bit == 1 ? "ON\n" : "OFF\n");
    }
    cout << out;
    return 0;
}
