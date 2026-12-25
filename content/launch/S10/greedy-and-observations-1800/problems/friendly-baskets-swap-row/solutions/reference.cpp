#include <bits/stdc++.h>
using namespace std;

// pairs holds the friendly pairs. Return the smallest reachable row.
vector<int> bestLine(int m, const vector<int>& row, const vector<pair<int, int>>& pairs) {
    int end = row.size();
    vector<vector<char>> friends(m + 1, vector<char>(m + 1, 0));
    for (int x = 1; x <= m; x++) friends[x][x] = 1;
    for (auto [u, v] : pairs) friends[u][v] = friends[v][u] = 1;
    vector<deque<int>> where(m + 1);
    for (int i = 0; i < end; i++) where[row[i]].push_back(i);
    vector<int> out;
    for (int step = 0; step < end; step++) {
        for (int x = 1; x <= m; x++) {
            if (where[x].empty()) continue;
            bool open = true;
            for (int y = 1; y <= m; y++)
                if (!friends[x][y] && !where[y].empty() && where[y].front() < where[x].front()) open = false;
            if (open) {
                out.push_back(x);  // viz: take
                where[x].pop_front();
                break;
            }
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> row(n);
    for (int& x : row) cin >> x;
    vector<pair<int, int>> pairs(k);
    for (auto& [u, v] : pairs) cin >> u >> v;
    vector<int> out = bestLine(m, row, pairs);
    for (size_t i = 0; i < out.size(); i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
