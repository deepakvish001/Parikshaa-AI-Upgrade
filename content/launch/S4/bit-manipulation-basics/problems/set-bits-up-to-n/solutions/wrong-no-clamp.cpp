#include <bits/stdc++.h>
using namespace std;

// Bug: adds rem - half for the part cycle without max(0, ...). When fewer than half numbers are left,
// none of them has bit b set, but this adds a negative number.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long n;
        cin >> n;
        long long total = 0;
        for (int b = 0; (1LL << b) <= n; b++) {
            long long half = 1LL << b;
            long long full = (n + 1) >> (b + 1);
            long long rem = (n + 1) & ((half << 1) - 1);
            total += full * half + (rem - half);
        }
        out += to_string(total);
        out += '\n';
    }
    cout << out;
    return 0;
}
