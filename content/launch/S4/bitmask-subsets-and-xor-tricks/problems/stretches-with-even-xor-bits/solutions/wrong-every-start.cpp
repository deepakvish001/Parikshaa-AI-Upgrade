#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every query it tries every start, extends with a running XOR and
// counts the 1 bits. A query over 2 * 10^5 wagons alone is 2 * 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        long long even = 0, odd = 0;
        for (int x = l; x <= r; x++) {
            long long cur = 0;
            for (int y = x; y <= r; y++) {
                cur ^= a[y];
                if (__builtin_popcountll(cur) % 2 == 0) even++;
                else odd++;
            }
        }
        out += to_string(even) + " " + to_string(odd) + "\n";
    }
    cout << out;
    return 0;
}
