#include <bits/stdc++.h>
using namespace std;

// Return the tiles as {row, column} pairs, rows and columns from 1.
vector<pair<int, int>> searchOrder(int r, int c, int sr, int sc) {
    vector<pair<int, int>> out = {{sr, sc}};
    const int dr[4] = {0, 1, 0, -1};
    const int dc[4] = {1, 0, -1, 0};
    int i = sr, j = sc, d = 0, len = 1;
    while ((int)out.size() < r * c) {
        int di = dr[d % 4], dj = dc[d % 4];  // viz: leg
        if (di == 0) {
            if (i >= 1 && i <= r) {
                if (dj == 1) {
                    for (int y = max(j + 1, 1); y <= min(j + len, c); y++) out.push_back({i, y});
                } else {
                    for (int y = min(j - 1, c); y >= max(j - len, 1); y--) out.push_back({i, y});
                }
            }
        } else if (j >= 1 && j <= c) {
            if (di == 1) {
                for (int x = max(i + 1, 1); x <= min(i + len, r); x++) out.push_back({x, j});
            } else {
                for (int x = min(i - 1, r); x >= max(i - len, 1); x--) out.push_back({x, j});
            }
        }
        i += di * len;
        j += dj * len;
        d++;
        if (d % 2 == 0) len++;
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, sr, sc;
    cin >> r >> c >> sr >> sc;
    for (auto& [row, col] : searchOrder(r, c, sr, sc)) cout << row << ' ' << col << '\n';
    return 0;
}
