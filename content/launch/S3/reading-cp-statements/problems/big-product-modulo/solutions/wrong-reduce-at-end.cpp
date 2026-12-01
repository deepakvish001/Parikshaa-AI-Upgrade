#include <bits/stdc++.h>
using namespace std;

// Bug: turns each value into a residue r < M correctly, but then multiplies without
// reducing after each step and takes % M only at the end. 2 residues make up to 1.0e18,
// the 3rd product is far past 9.2e18, and the long long wraps. The pair sum adds up to
// 80000 products of size 1.0e18 and wraps the same way.
const long long M = 1000000007LL;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        long long p = 1, pre = 0, q = 0;
        for (int k = 0; k < n; k++) {
            long long x;
            cin >> x;
            long long r = ((x % M) + M) % M;
            q += r * pre;
            pre += r;
            p *= r;
        }
        cout << ((p % M) + M) % M << " " << ((q % M) + M) % M << "\n";
    }
    return 0;
}
