#include <bits/stdc++.h>
using namespace std;

// rows holds n strings of . # S E X. Return {safety, steps}.
pair<int, int> safestRoute(const vector<string>& rows) {
    int n = rows.size(), m = rows[0].size(), total = n * m;
    string cells;
    for (const string& row : rows) cells += row;
    const int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    vector<int> danger(total, -1), line_;
    for (int v = 0; v < total; v++)
        if (cells[v] == 'X') {
            danger[v] = 0;
            line_.push_back(v);
        }
    for (size_t head = 0; head < line_.size(); head++) {
        int v = line_[head];
        for (int d = 0; d < 4; d++) {
            int a = v / m + dr[d], b = v % m + dc[d], u = a * m + b;
            if (a >= 0 && a < n && b >= 0 && b < m && danger[u] < 0) {
                danger[u] = danger[v] + 1;  // viz: spread
                line_.push_back(u);
            }
        }
    }
    int start = cells.find('S'), end = cells.find('E');
    auto stepsWith = [&](int need) {
        if (danger[start] < need) return -1;
        vector<int> dist(total, -1), todo = {start};
        dist[start] = 0;
        for (size_t head = 0; head < todo.size(); head++) {
            int v = todo[head];
            if (v == end) return dist[v];
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d], u = a * m + b;
                if (a >= 0 && a < n && b >= 0 && b < m && dist[u] < 0 && danger[u] >= need && cells[u] != '#') {
                    dist[u] = dist[v] + 1;
                    todo.push_back(u);
                }
            }
        }
        return -1;
    };
    int low = 1, high = danger[start];
    pair<int, int> best = {-1, -1};
    while (low <= high) {
        int mid = (low + high) / 2;
        int steps = stepsWith(mid);
        if (steps >= 0) {
            best = {mid, steps};
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return best;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> rows(n);
    for (auto& row : rows) cin >> row;
    auto [safety, steps] = safestRoute(rows);
    cout << safety << ' ' << steps << '\n';
    return 0;
}
