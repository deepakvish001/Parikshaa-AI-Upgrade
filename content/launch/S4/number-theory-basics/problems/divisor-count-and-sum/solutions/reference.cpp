#include <bits/stdc++.h>
using namespace std;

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
    // cnt[k] = how many divisors k has, sig[k] = their sum. For x <= 2 * 10^5 the sum is at
    // most 833280, so int is enough. Every d is a divisor of exactly d, 2d, 3d, ...
    vector<int> cnt(m + 1, 0), sig(m + 1, 0);
    for (int d = 1; d <= m; d++) {
        int top = m / d;  // viz: walk
        for (int k = d; k <= top * d; k += d) {
            cnt[k]++;
            sig[k] += d;
        }
    }
    string out;
    for (int i = 0; i < q; i++) {
        int x = xs[i];
        out += to_string(cnt[x]) + " " + to_string(sig[x]) + "\n";  // viz: answer
    }
    cout << out;
    return 0;
}
