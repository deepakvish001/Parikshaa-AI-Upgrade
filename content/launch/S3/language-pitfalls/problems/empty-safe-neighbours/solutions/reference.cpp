#include <bits/stdc++.h>
using namespace std;

// The loop is written as i + 1 < k with a signed int k, so k = 0 and k = 1 simply skip it.
// (v.size() - 1 would be unsigned: for an empty list it is 18446744073709551615, not -1.)
// The values are long long, so a[i + 1] - a[i] (up to 4 * 10^9) is computed in 64 bits.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int j = 1; j <= q; j++) {
        int k;
        cin >> k;
        vector<long long> a(k);
        for (auto& x : a) cin >> x;
        long long best = 0;
        for (int i = 0; i + 1 < k; i++) {
            long long d = llabs(a[i + 1] - a[i]);
            best = max(best, d);                                               // viz: gap
        }
        out += to_string(best);
        out += '\n';                                                           // viz: answer
    }
    cout << out;
    return 0;
}
