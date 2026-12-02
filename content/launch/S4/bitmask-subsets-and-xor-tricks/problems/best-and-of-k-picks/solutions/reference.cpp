#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Greedy from the top bit: keep bit b if at least k packets contain every bit kept so far plus b.
    int ans = 0;
    for (int b = 29; b >= 0; b--) {
        int cand = ans | (1 << b);
        int cnt = 0;
        for (int v : a)
            if ((v & cand) == cand) cnt++;
        if (cnt >= k) {
            ans = cand;   // viz: keep
        }
    }
    cout << ans << '\n';
    return 0;
}
