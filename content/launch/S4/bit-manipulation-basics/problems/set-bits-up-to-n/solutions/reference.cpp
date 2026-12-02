#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long n;
        cin >> n;
        long long total = 0;   // up to about 2.6 * 10^16: 64 bits
        for (int b = 0; (1LL << b) <= n; b++) {   // bits above the top bit of n are 0 on every page
            long long half = 1LL << b;   // 1LL, not 1: an int shift by 31 or more is undefined
            long long full = (n + 1) >> (b + 1);   // whole cycles of length 2^(b+1) among 0..n
            long long rem = (n + 1) & ((half << 1) - 1);   // numbers left after the whole cycles
            long long ones = full * half + max(0LL, rem - half);   // pages with bit b set
            total += ones;   // viz: bit
        }
        out += to_string(total);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
