#include <bits/stdc++.h>
using namespace std;

// Every value is first turned into a residue r in [0, M). Then every product is of
// 2 numbers below M (< 1.0e18, fits in long long) and is reduced at once.
const long long M = 1000000007LL;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        long long p = 1, pre = 0, q = 0;  // reset for every test
        for (int k = 0; k < n; k++) {
            long long x;
            cin >> x;
            long long r = ((x % M) + M) % M;  // C++ % keeps the sign of x: fix it
            q = (q + r * pre) % M;
            pre = (pre + r) % M;
            p = p * r % M;                                                     // viz: take
        }
        out += to_string(p) + " " + to_string(q) + "\n";                      // viz: answer
    }
    cout << out;
    return 0;
}
