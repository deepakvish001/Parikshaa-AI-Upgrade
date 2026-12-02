#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n + 1, 0);   // a[1..n]
    for (int i = 1; i <= n; i++) cin >> a[i];
    // TODO: prepare what you need from a here
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        long long ans = 0;   // TODO: the share of the farmers l..r, mod MOD
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
