#include <bits/stdc++.h>
using namespace std;

// floor holds n strings of . # G. Return the longest wait, or -1.
int worstWait(const vector<string>& floor) {
    int n = floor.size(), m = floor[0].size();
    string cells;
    for (const string& row : floor) cells += row;
    vector<int> dist(n * m, -1), line_;
    for (int v = 0; v < n * m; v++)
        if (cells[v] == 'G') dist[v] = 0, line_.push_back(v);
    const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (size_t head = 0; head < line_.size(); head++) {
        int v = line_[head];
        for (int d = 0; d < 4; d++) {
            int a = v / m + dr[d], b = v % m + dc[d], u = a * m + b;
            if (a >= 0 && a < n && b >= 0 && b < m && cells[u] != '#' && dist[u] < 0) {
                dist[u] = dist[v] + 1;  // viz: spread
                line_.push_back(u);
            }
        }
    }
    int worst = 0;
    for (int v = 0; v < n * m; v++) {
        if (cells[v] != '.') continue;
        if (dist[v] < 0) return -1;
        if (dist[v] > worst) worst = dist[v];
    }
    return worst;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> floor(n);
    for (auto& row : floor) cin >> row;
    cout << worstWait(floor) << '\n';
    return 0;
}
