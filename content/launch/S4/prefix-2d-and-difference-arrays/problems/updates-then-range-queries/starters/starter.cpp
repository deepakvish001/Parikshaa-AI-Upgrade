#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<long long> a(n + 1, 0);   // a[1..n]
    for (int i = 1; i <= n; i++) cin >> a[i];
    while (m--) {
        int l, r;
        long long x;
        cin >> l >> r >> x;
        // TODO: record the update "add x to shelves l..r"
    }
    // TODO: build what you need for the questions
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        long long ans = 0;   // TODO: the total stock of shelves l..r
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
