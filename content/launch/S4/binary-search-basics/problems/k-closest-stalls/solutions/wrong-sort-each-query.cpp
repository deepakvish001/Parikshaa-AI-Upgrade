#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every visitor it sorts all n stalls by (distance, position), takes the first k
// and sorts those by position. That is O(n log n) per visitor: about 5 * 10^4 sorts of 5 * 10^4 stalls.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    string out;
    vector<long long> b;
    while (q--) {
        long long x;
        int k;
        cin >> x >> k;
        b = a;
        sort(b.begin(), b.end(), [&](long long p, long long r) {
            long long dp = llabs(p - x), dr = llabs(r - x);
            return dp != dr ? dp < dr : p < r;
        });
        sort(b.begin(), b.begin() + k);
        for (int i = 0; i < k; i++) {
            if (i) out += ' ';
            out += to_string(b[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
