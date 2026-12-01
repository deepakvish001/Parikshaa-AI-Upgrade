#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> h(n + 1);  // 1-based: h[1..n]
    for (int i = 1; i <= n; i++) cin >> h[i];
    // Gap i lies between step i and step i + 1, for i = 1..n - 1.
    // pre[i] = effort of gaps 1..i, pre[0] = 0. Up to 3 * 10^13, so long long.
    vector<long long> pre(n, 0);
    for (int i = 1; i < n; i++) {
        long long gap = llabs(h[i + 1] - h[i]);
        pre[i] = pre[i - 1] + gap;  // viz: gap
    }
    string out;
    for (int j = 0; j < q; j++) {
        int l, r;
        cin >> l >> r;
        if (l > r) {
            swap(l, r);  // viz: swap
        }
        // From step l to step r we cross gaps l, l + 1, ..., r - 1 (none when l = r).
        long long effort = pre[r - 1] - pre[l - 1];
        out += to_string(effort);  // viz: query
        out += '\n';
    }
    cout << out;
    return 0;
}
