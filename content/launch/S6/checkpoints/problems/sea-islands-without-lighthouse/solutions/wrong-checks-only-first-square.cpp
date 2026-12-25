#include <bits/stdc++.h>
using namespace std;

// grid holds '.', '#', 'L'. Return {count, biggest}.
pair<int, int> darkIslands(const vector<string>& grid) {
    int r = grid.size(), c = grid[0].size();
    vector<char> seen(r * c, 0);
    vector<int> st;
    int cnt = 0, biggest = 0;
    for (int s = 0; s < r * c; s++) {
        if (grid[s / c][s % c] == '.' || seen[s]) continue;
        seen[s] = 1;
        st.push_back(s);
        int sz = 0;
        bool lit = false;
        while (!st.empty()) {
            int x = st.back();
            st.pop_back();
            int i = x / c, j = x % c;
            sz++;  // viz: take
            if (x == s && grid[i][j] == 'L') lit = true;
            const int di[4] = {-1, 1, 0, 0}, dj[4] = {0, 0, -1, 1};
            for (int k = 0; k < 4; k++) {
                int a = i + di[k], b = j + dj[k];
                if (a >= 0 && a < r && b >= 0 && b < c && grid[a][b] != '.' && !seen[a * c + b]) {
                    seen[a * c + b] = 1;
                    st.push_back(a * c + b);
                }
            }
        }
        if (!lit) {
            cnt++;
            biggest = std::max(biggest, sz);
        }
    }
    return {cnt, biggest};
}

int main() {
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (auto& row : grid) cin >> row;
    auto [a, b] = darkIslands(grid);
    cout << a << ' ' << b << '\n';
    return 0;
}
