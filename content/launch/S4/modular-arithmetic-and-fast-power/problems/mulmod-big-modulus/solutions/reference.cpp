#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long a, b, m;
        cin >> a >> b >> m;
        // a * b mod m by doubling: walk the bits of b, adding a, 2a, 4a, ... (all mod m).
        // Every value stays below m <= 10^18, so a sum of 2 of them is below 2 * 10^18,
        // under the long long limit of about 9.22 * 10^18. (In C++ one line also works:
        // (long long)((__int128)a * b % m), since __int128 holds up to about 1.7 * 10^38.)
        long long result = 0, x = a, y = b;
        while (y > 0) {
            if (y % 2 == 1) {
                result = (result + x) % m;  // viz: add
            }
            x = (x + x) % m;  // viz: double
            y /= 2;
        }
        out += to_string(result);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
