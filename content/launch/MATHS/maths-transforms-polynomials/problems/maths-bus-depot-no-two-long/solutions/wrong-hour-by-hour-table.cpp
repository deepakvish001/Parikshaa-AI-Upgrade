#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t;
    cin >> n >> t;
    vector<long long> a(n + 1, 0), shorter(n + 1, 0), longer(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    shorter[0] = 1;
    for (int m = 1; m <= n; m++) {
        for (int len = 1; len <= m; len++) {
            if (len <= t) shorter[m] = (shorter[m] + a[len] * (shorter[m - len] + longer[m - len])) % 998244353;
            else longer[m] = (longer[m] + a[len] * shorter[m - len]) % 998244353;
        }
        cout << (shorter[m] + longer[m]) % 998244353 << (m < n ? ' ' : '\n');
    }
}
