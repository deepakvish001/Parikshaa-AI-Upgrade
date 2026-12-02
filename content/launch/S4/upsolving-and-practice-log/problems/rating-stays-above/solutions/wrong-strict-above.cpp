#include <bits/stdc++.h>
using namespace std;

// Bug: tests sufmin[mid] > t, so a rating exactly equal to t counts as a drop. The statement
// says the rating may touch t: "never below t" means >= t.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> rating(n + 1), sufmin(n + 2, 0);
    for (int i = 1; i <= n; i++) cin >> rating[i];
    sufmin[n] = rating[n];
    for (int i = n - 1; i >= 1; i--) sufmin[i] = min(rating[i], sufmin[i + 1]);
    string out;
    while (q--) {
        int t;
        cin >> t;
        int lo = 1, hi = n, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (sufmin[mid] > t) { ans = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
