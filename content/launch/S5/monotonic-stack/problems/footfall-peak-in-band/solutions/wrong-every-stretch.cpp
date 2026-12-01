#include <bits/stdc++.h>
using namespace std;

// Every stretch l..r with a running maximum: correct, but about 5 * 10^9 stretches for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, lo, hi;
    cin >> n >> lo >> hi;
    vector<int> f(n);
    for (auto& v : f) cin >> v;
    long long cnt = 0, total = 0;
    for (int l = 0; l < n; l++) {
        int top = 0;
        for (int r = l; r < n; r++) {
            top = max(top, f[r]);
            if (lo <= top && top <= hi) {
                cnt++;
                total += top;
            }
        }
    }
    cout << cnt << ' ' << total << '\n';
    return 0;
}
