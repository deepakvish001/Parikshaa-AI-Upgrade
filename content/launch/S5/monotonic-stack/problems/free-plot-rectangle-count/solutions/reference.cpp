#include <bits/stdc++.h>
using namespace std;

// h[c]: free cells going up from row r in column c. ends[c]: free rectangles whose bottom-right cell is (r, c).
// With p = the nearest column left of c with h[p] < h[c] (or -1): ends[c] = h[c] * (c - p) + ends[p].
// The total reaches about 8 * 10^10: long long.
long long countSites(const vector<string>& grid, int n, int m) {
    vector<int> h(m, 0), st;
    vector<long long> ends(m, 0);
    st.reserve(m);
    long long total = 0;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) h[c] = grid[r][c] == '.' ? h[c] + 1 : 0;
        st.clear();
        for (int c = 0; c < m; c++) {
            while (!st.empty() && h[st.back()] >= h[c]) st.pop_back();
            int p = st.empty() ? -1 : st.back();
            ends[c] = (long long)h[c] * (c - p) + (p >= 0 ? ends[p] : 0);  // viz: ends
            total += ends[c];
            st.push_back(c);
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> grid(n);
    for (auto& row : grid) cin >> row;
    cout << countSites(grid, n, m) << '\n';
    return 0;
}
