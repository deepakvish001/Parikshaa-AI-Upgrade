#include <bits/stdc++.h>
using namespace std;

// Bug: the prefix array is int. 3 days of 10^9 litres already pass 2^31 - 1 = 2147483647,
// so pre[] overflows (undefined behaviour in C++) and big totals come out wrong.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        int x;
        cin >> x;
        pre[i] = pre[i - 1] + x;
    }
    while (q--) {
        int l, r;
        cin >> l >> r;
        long long total = pre[r] - pre[l - 1];
        cout << total << '\n';
    }
    return 0;
}
