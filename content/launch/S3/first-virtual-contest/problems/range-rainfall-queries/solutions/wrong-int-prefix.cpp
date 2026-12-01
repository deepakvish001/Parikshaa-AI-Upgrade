#include <bits/stdc++.h>
using namespace std;

// Contest mistake: the prefix array is int. Each reading fits in int, but the
// running total passes 2^31 - 1 after 3 days of 10^9 and wraps around.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> pre(n + 1, 0), wet(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        int x;
        cin >> x;
        pre[i] = pre[i - 1] + x;
        wet[i] = wet[i - 1] + (x > 0 ? 1 : 0);
    }
    string out;
    for (int j = 0; j < q; j++) {
        int l, r;
        cin >> l >> r;
        long long total = pre[r] - pre[l - 1];
        int days = wet[r] - wet[l - 1];
        long long avg = days > 0 ? total / days : 0;
        out += to_string(total) + " " + to_string(avg) + "\n";
    }
    cout << out;
    return 0;
}
