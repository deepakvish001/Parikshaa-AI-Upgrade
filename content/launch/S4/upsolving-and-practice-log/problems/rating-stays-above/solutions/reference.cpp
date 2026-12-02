#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> rating(n + 1);   // rating[1..n]
    for (int i = 1; i <= n; i++) cin >> rating[i];
    // sufmin[i] = min(rating[i..n]); it never decreases as i grows
    vector<int> sufmin(n + 2, 0);
    sufmin[n] = rating[n];
    for (int i = n - 1; i >= 1; i--) {
        sufmin[i] = min(rating[i], sufmin[i + 1]);   // viz: suffix
    }
    string out;
    while (q--) {
        int t;
        cin >> t;
        // first i with sufmin[i] >= t, closed template; -1 if there is none
        int lo = 1, hi = n, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (sufmin[mid] >= t) { ans = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
