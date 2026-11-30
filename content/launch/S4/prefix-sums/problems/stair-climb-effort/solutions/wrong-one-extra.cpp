#include <bits/stdc++.h>
using namespace std;

// Mistake: uses the range formula pre[r] - pre[l - 1] as if the query asked for gaps l..r.
// From step l to step r there are only r - l gaps (l..r - 1), so it adds the gap after step r,
// and for r = n it reads pre[n], which was never filled and is 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> h(n + 1);
    for (int i = 1; i <= n; i++) cin >> h[i];
    vector<long long> pre(n + 1, 0);
    for (int i = 1; i < n; i++) pre[i] = pre[i - 1] + llabs(h[i + 1] - h[i]);
    string out;
    for (int j = 0; j < q; j++) {
        int l, r;
        cin >> l >> r;
        if (l > r) swap(l, r);
        out += to_string(pre[r] - pre[l - 1]);
        out += '\n';
    }
    cout << out;
    return 0;
}
