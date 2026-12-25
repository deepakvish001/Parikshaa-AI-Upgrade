#include <bits/stdc++.h>
#pragma GCC optimize("O3,unroll-loops")
#pragma GCC target("avx2")
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> r(n), s(n);
    for (int& x : r) {
        cin >> x;
        x %= k;
    }
    for (int& x : s) cin >> x;
    long long total = 0;
    for (int i = 1; i < n; i++) {
        int a = r[i] ? k - r[i] : 0, sender = s[i], count = 0;
        const int *pr = r.data(), *ps = s.data();
        for (int j = 0; j < i; j++) count += (pr[j] == a) & (ps[j] != sender);
        total += count;
    }
    cout << total << '\n';
    return 0;
}
