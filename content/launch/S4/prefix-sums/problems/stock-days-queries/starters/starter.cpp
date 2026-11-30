#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> c(n + 1, 0);   // c[1..n]
    for (int i = 1; i <= n; i++) cin >> c[i];
    // TODO: prepare what you need from c here
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        long long ans = 0;   // TODO: the stock-days of the days l..r
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
