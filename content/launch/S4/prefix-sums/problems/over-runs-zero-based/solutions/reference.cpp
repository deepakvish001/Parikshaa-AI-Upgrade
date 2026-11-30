#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    // runs[0..n-1]: over 0 is the first over, exactly as the app stores it.
    vector<int> runs(n);
    for (int i = 0; i < n; i++) cin >> runs[i];
    // pre[k] = runs of the first k overs, that is overs 0..k-1; pre[0] = 0.
    // The biggest total is 36 * 10^5 = 3.6 * 10^6, so int is enough; long long costs nothing.
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) {
        pre[i + 1] = pre[i] + runs[i];   // viz: build
    }
    string out;
    out.reserve((size_t)q * 9);
    for (int k = 0; k < q; k++) {
        int l, r;
        cin >> l >> r;
        // overs l..r = the first r + 1 overs minus the first l overs
        long long total = pre[r + 1] - pre[l];
        out += to_string(total);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
