#include <bits/stdc++.h>
using namespace std;

// Wrong: pops with <=, so a diya of the same height counts as "taller".
// In 5 5 3 5 the first 5 answers 1 instead of -1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> h(n);
        for (auto& x : h) cin >> x;
        vector<int> ans(n, -1), st;
        for (int k = 0; k < 2 * n; k++) {
            int i = k % n;
            while (!st.empty() && h[st.back()] <= h[i]) {
                if (st.back() != i) ans[st.back()] = k - st.back();
                st.pop_back();
            }
            if (k < n) st.push_back(i);
        }
        for (int i = 0; i < n; i++) cout << ans[i] << (i + 1 < n ? ' ' : '\n');
    }
    return 0;
}
