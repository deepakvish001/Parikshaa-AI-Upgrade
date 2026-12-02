#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every capacity it tries all 2^n packs again and adds each one up
// bit by bit. That is q * 2^n * n steps, about 10^12 for 20 dishes and 5 * 10^4 capacities.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> w(n), t(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> t[i];
    string out;
    while (q--) {
        long long cap;
        cin >> cap;
        long long best = 0;
        for (int mask = 0; mask < (1 << n); mask++) {
            long long sw = 0, st = 0;
            for (int i = 0; i < n; i++) {
                if (mask >> i & 1) {
                    sw += w[i];
                    st += t[i];
                }
            }
            if (sw <= cap && st > best) best = st;
        }
        out += to_string(best);
        out += '\n';
    }
    cout << out;
    return 0;
}
