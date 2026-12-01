#include <bits/stdc++.h>
using namespace std;

// Wrong: pops with <=, counts the equal student as seen, and then also counts the next
// taller student. In 4 4 9 the first 4 sees only the second 4 (it hides the 9), not 2.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> h(n), ans(n, 0), st;
        for (auto& x : h) cin >> x;
        for (int i = n - 1; i >= 0; i--) {
            int seen = 0;
            while (!st.empty() && h[st.back()] <= h[i]) {
                st.pop_back();
                seen++;
            }
            if (!st.empty()) seen++;
            ans[i] = seen;
            st.push_back(i);
        }
        for (int i = 0; i < n; i++) cout << ans[i] << (i + 1 < n ? ' ' : '\n');
    }
    return 0;
}
