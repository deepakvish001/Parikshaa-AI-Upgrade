#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        // cnt[b] = how many codes seen so far have bit length b (b = 0 only for the code 0).
        // Two codes are a steady pair exactly when their bit lengths are equal.
        long long cnt[32] = {0};
        long long ans = 0;  // up to n * (n - 1) / 2, about 2 * 10^10: needs 64 bits
        for (int i = 0; i < n; i++) {
            unsigned int x = (unsigned int)a[i];
            int b = (x == 0) ? 0 : 32 - __builtin_clz(x);  // __builtin_clz(0) is undefined
            ans += cnt[b];  // viz: pair
            cnt[b]++;
        }
        cout << ans << "\n";  // viz: case
    }
    return 0;
}
