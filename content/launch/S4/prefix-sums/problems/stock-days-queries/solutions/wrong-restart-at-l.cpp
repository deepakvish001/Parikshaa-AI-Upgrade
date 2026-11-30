#include <bits/stdc++.h>
using namespace std;

// Bug: counts the stock as if it started from 0 on day l. It drops the stock carried in from
// days 1..l-1: the true bill is this value plus (r - l + 1) * S[l - 1].
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> stock(n + 1, 0), p2(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long ci;
        cin >> ci;
        stock[i] = stock[i - 1] + ci;
        p2[i] = p2[i - 1] + stock[i];
    }
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        long long fromL = (p2[r] - p2[l - 1]) - (long long)(r - l + 1) * stock[l - 1];
        out += to_string(fromL);
        out += '\n';
    }
    cout << out;
    return 0;
}
