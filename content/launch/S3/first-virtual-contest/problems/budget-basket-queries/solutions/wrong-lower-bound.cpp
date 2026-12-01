#include <bits/stdc++.h>
using namespace std;

// Contest mistake: lower_bound instead of upper_bound. lower_bound finds the first
// pre[k] >= b, so when b equals a prefix sum exactly, that k is skipped and the answer is 1 short.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    sort(p.begin(), p.end());
    vector<long long> pre(n + 1, 0);
    for (int k = 1; k <= n; k++) pre[k] = pre[k - 1] + p[k - 1];
    string out;
    for (int j = 0; j < q; j++) {
        long long b;
        cin >> b;
        int k = int(lower_bound(pre.begin(), pre.end(), b) - pre.begin()) - 1;
        if (k < 0) k = 0;
        out += to_string(k) + "\n";
    }
    cout << out;
    return 0;
}
