#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> c(n + 1, 0);   // c[1..n]; c[0] is not a day
    for (int i = 1; i <= n; i++) cin >> c[i];
    // stock[i] = c[1] + ... + c[i], the stock at the end of day i
    // p2[i] = stock[1] + ... + stock[i], the stock-days of days 1..i
    vector<long long> stock(n + 1, 0), p2(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        stock[i] = stock[i - 1] + c[i];
        p2[i] = p2[i - 1] + stock[i];   // viz: day
    }
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        long long ans = p2[r] - p2[l - 1];
        out += to_string(ans);   // viz: query
        out += '\n';
    }
    cout << out;
    return 0;
}
