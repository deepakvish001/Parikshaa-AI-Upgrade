#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int k = 0; k < q; k++) {
        long long x;
        cin >> x;
        // Mistake: a double has 53 bits of precision. Near 10^18 it cannot hold x exactly, so
        // x = r * r - 1 is rounded up to r * r and the square root comes out as r, 1 too big.
        long long r = (long long)sqrt((double)x);
        out += to_string(r);
        out += '\n';
    }
    cout << out;
    return 0;
}
