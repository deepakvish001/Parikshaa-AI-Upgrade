#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, d;
    cin >> k >> d;
    int n = 1 << k;
    vector<int> a(n), b(n);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    for (int s = 0; s < n; s++) {
        long long total = 0;
        for (int t = 0; t < n; t++) {
            int left = bitset<16>(t).count(), right = bitset<16>(s ^ t).count();
            if (abs(left - right) <= d && (t & s) == t) total += (long long)a[t] * b[s ^ t];
        }
        cout << total % 998244353 << (s + 1 < n ? ' ' : '\n');
    }
}
