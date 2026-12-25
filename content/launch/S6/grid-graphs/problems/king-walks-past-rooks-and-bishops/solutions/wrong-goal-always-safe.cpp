#include <bits/stdc++.h>
using namespace std;

// rows holds n strings of . K E R B. Return the fewest moves, or -1.
int safeWalk(const vector<string>& rows) {
    int n = rows.size(), m = rows[0].size();
    string cells;
    for (const string& row : rows) cells += row;
    const int dr[8] = {1, -1, 0, 0, 1, 1, -1, -1}, dc[8] = {0, 0, 1, -1, 1, -1, 1, -1};
    vector<char> danger(n * m, 0);
    for (int d = 0; d < 8; d++) {
        char want = d < 4 ? 'R' : 'B';
        vector<char> lit(n * m, 0);
        for (int i = 0; i < n; i++) {
            int r = dr[d] >= 0 ? i : n - 1 - i, a = r - dr[d];
            if (a < 0 || a >= n) continue;
            for (int j = 0; j < m; j++) {
                int c = dc[d] >= 0 ? j : m - 1 - j, b = c - dc[d];
                if (b < 0 || b >= m) continue;
                int prev = a * m + b;
                char piece = cells[prev];
                bool hit = (piece == 'R' || piece == 'B') ? piece == want : lit[prev];
                if (hit) lit[r * m + c] = danger[r * m + c] = 1;
            }
        }
    }
    vector<int> dist(n * m, -1), line_ = {(int)cells.find('K')};
    dist[line_[0]] = 0;
    for (size_t head = 0; head < line_.size(); head++) {
        int v = line_[head];
        if (cells[v] == 'E') return dist[v];
        for (int d = 0; d < 8; d++) {
            int a = v / m + dr[d], b = v % m + dc[d];
            if (a < 0 || a >= n || b < 0 || b >= m) continue;
            int u = a * m + b;
            if (dist[u] < 0 && ((!danger[u] && cells[u] == '.') || cells[u] == 'E')) {
                dist[u] = dist[v] + 1;  // viz: move
                line_.push_back(u);
            }
        }
    }
    return -1;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> rows(n);
    for (auto& row : rows) cin >> row;
    cout << safeWalk(rows) << '\n';
    return 0;
}
