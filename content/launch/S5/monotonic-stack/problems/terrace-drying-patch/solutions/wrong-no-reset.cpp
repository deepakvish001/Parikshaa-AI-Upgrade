#include <bits/stdc++.h>
using namespace std;

// Wrong: a blocked tile does not reset the column height to 0. The height then counts all
// free tiles above in that column, even across a water tank, and the bars become too tall.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> height(m, 0), st;
    long long best = 0;
    for (int r = 0; r < n; r++) {
        string row;
        cin >> row;
        for (int c = 0; c < m; c++)
            if (row[c] == '.') height[c]++;
        st.clear();
        for (int j = 0; j <= m; j++) {
            int cur = (j < m) ? height[j] : 0;
            while (!st.empty() && height[st.back()] >= cur) {
                int top = st.back();
                st.pop_back();
                int left = st.empty() ? -1 : st.back();
                best = max(best, 1LL * height[top] * (j - left - 1));
            }
            st.push_back(j);
        }
    }
    cout << best << '\n';
    return 0;
}
