#include <bits/stdc++.h>
using namespace std;

// Bug: pre is right (pre[k] = runs of overs 0..k-1), but the answer pre[r] - pre[l] treats r
// as if it were NOT included: it adds overs l..r-1 and forgets over r.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        pre[i + 1] = pre[i] + x;
    }
    while (q--) {
        int l, r;
        cin >> l >> r;
        cout << pre[r] - pre[l] << '\n';
    }
    return 0;
}
