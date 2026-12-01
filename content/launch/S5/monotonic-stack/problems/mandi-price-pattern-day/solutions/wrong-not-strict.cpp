#include <bits/stdc++.h>
using namespace std;

// Wrong: allows the settle price to equal the old low (low[j] <= a[k]). In 2 5 2 the last 2
// is not above the first 2, so there is no pattern, but it answers 3.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n), low(n), st;
        for (auto& x : a) cin >> x;
        int lowest = INT_MAX, ans = -1;
        for (int k = 0; k < n && ans == -1; k++) {
            while (!st.empty() && a[st.back()] <= a[k]) st.pop_back();
            if (!st.empty() && low[st.back()] <= a[k]) ans = k + 1;
            low[k] = lowest;
            st.push_back(k);
            lowest = min(lowest, a[k]);
        }
        cout << ans << '\n';
    }
    return 0;
}
