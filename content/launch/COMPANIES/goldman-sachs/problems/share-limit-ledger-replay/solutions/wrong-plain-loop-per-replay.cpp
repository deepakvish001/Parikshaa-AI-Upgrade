#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, top;
    cin >> n >> q >> top;
    vector<int> orders(n);
    for (auto& v : orders) cin >> v;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            int i, v;
            cin >> i >> v;
            orders[i - 1] = v;
            continue;
        }
        int l, r, x;
        cin >> l >> r >> x;
        for (int i = l - 1; i < r; i++) x = min(top, max(0, x + orders[i]));
        cout << x << '\n';
    }
    return 0;
}
