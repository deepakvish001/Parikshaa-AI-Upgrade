#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long MOD = 1000000007LL;
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Bug: incl[i] = a[0] * ... * a[i] includes village i itself, and it is used as "the left part".
    vector<long long> incl(n);
    long long run = 1;
    for (int i = 0; i < n; i++) {
        run = run * a[i] % MOD;
        incl[i] = run;
    }
    vector<long long> ans(n);
    long long suf = 1;
    for (int i = n - 1; i >= 0; i--) {
        ans[i] = incl[i] * suf % MOD;
        suf = suf * a[i] % MOD;
    }
    for (int i = 0; i < n; i++) cout << ans[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
