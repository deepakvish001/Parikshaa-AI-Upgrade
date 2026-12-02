#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long l, r;   // up to 10^18: 64 bits
        cin >> l >> r;
        int shift = 0;
        while (l != r) {   // a bit below the first difference flips somewhere in [l, r]
            l >>= 1;
            r >>= 1;
            shift++;   // viz: shift
        }
        long long ans = l << shift;   // l is a long long, so this is a 64-bit shift
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
