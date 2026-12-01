#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> v(n);
    for (auto &x : v) cin >> x;
    // w[s] = v[s] + ... + v[s + k - 1], the visitors of the block that starts on day s (0-based)
    vector<long long> w(n - k + 1, 0);
    long long cur = 0;
    for (int i = 0; i < n; i++) {
        cur += v[i];                    // day i comes in
        if (i >= k) cur -= v[i - k];    // day i - k goes out
        if (i >= k - 1) {
            int s = i - k + 1;
            w[s] = cur;   // viz: window
        }
    }
    // second block starts at s >= k; the first block can be any start 0..s - k
    long long leftBest = 0, ans = 0;
    for (int s = k; s <= n - k; s++) {
        leftBest = max(leftBest, w[s - k]);
        ans = max(ans, leftBest + w[s]);   // viz: pair
    }
    cout << ans << '\n';
    return 0;
}
