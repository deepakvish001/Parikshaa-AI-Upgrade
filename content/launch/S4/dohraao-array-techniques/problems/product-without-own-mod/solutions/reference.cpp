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
    vector<long long> ans(n);
    // pre[i] = a[0] * a[1] * ... * a[i - 1] mod MOD: every village to the left of i
    vector<long long> pre(n + 1, 1);
    for (int i = 0; i < n; i++) {
        pre[i + 1] = pre[i] * a[i] % MOD;   // viz: pre
    }
    // walk from the right; suf = product of every village to the right of i
    long long suf = 1;
    for (int i = n - 1; i >= 0; i--) {
        ans[i] = pre[i] * suf % MOD;   // viz: ans
        suf = suf * a[i] % MOD;
    }
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(ans[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
