#include <bits/stdc++.h>
using namespace std;

// Mistake: divisors are walked in pairs (d, k / d) with d * d <= k, which is a good speed-up,
// but the pair is always added as 2 divisors. When k = d * d, both halves are the same number,
// so every perfect square gets 1 divisor too many and its square root added twice.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> xs(q);
    int m = 1;
    for (int i = 0; i < q; i++) {
        cin >> xs[i];
        m = max(m, xs[i]);
    }
    vector<int> cnt(m + 1, 0), sig(m + 1, 0);
    for (long long d = 1; d * d <= m; d++) {
        for (long long k = d * d; k <= m; k += d) {
            cnt[k] += 2;
            sig[k] += (int)(d + k / d);
        }
    }
    string out;
    for (int i = 0; i < q; i++) {
        int x = xs[i];
        out += to_string(cnt[x]) + " " + to_string(sig[x]) + "\n";
    }
    cout << out;
    return 0;
}
