#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    // Planks are 1-based. d has boxes 0..n + 1, because a painter with r = n writes to d[n + 1].
    vector<int> d(n + 2, 0);
    for (int j = 0; j < m; j++) {
        int l, r;
        cin >> l >> r;
        d[l] += 1;  // one more coat starts at plank l
        d[r + 1] -= 1;  // viz: paint
    }
    // The running sum of d is the number of coats: after adding d[i], cur is the coats on plank i.
    int cur = 0, ans = 0;
    for (int i = 1; i <= n; i++) {
        cur += d[i];
        if (cur >= k) {  // at least k coats, not exactly k
            ans += 1;  // viz: enough
        }
    }
    cout << ans << "\n";
    return 0;
}
