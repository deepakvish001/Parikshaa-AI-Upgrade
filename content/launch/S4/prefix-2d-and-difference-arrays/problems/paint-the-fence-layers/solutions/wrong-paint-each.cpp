#include <bits/stdc++.h>
using namespace std;

// Mistake: paints every plank of every range one by one. Correct, but with m = 5 * 10^4 painters
// who each paint about 10^6 planks it is about 5 * 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> coats(n + 1, 0);
    for (int j = 0; j < m; j++) {
        int l, r;
        cin >> l >> r;
        for (int p = l; p <= r; p++) coats[p]++;
    }
    int ans = 0;
    for (int p = 1; p <= n; p++) {
        if (coats[p] >= k) ans++;
    }
    cout << ans << "\n";
    return 0;
}
