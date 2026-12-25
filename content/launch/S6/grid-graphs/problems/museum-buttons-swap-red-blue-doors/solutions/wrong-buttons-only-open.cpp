#include <bits/stdc++.h>
using namespace std;

// rows holds n strings. Return the fewest steps, or -1.
int fewestSteps(const vector<string>& rows) {
    int n = rows.size(), m = rows[0].size();
    string cells;
    for (const string& row : rows) cells += row;
    vector<int> dist(2 * n * m, -1), line_ = {2 * (int)cells.find('S')};
    dist[line_[0]] = 0;
    const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (size_t head = 0; head < line_.size(); head++) {
        int state = line_[head], v = state / 2, swapped = state % 2;
        if (cells[v] == 'E') return dist[state];
        for (int d = 0; d < 4; d++) {
            int a = v / m + dr[d], b = v % m + dc[d];
            if (a < 0 || a >= n || b < 0 || b >= m) continue;
            int u = a * m + b;
            char ch = cells[u];
            if (ch == '#' || (ch == 'R' && swapped) || (ch == 'B' && !swapped)) continue;
            int nxt = 2 * u + (swapped | (ch == '*' ? 1 : 0));
            if (dist[nxt] < 0) {
                dist[nxt] = dist[state] + 1;  // viz: move
                line_.push_back(nxt);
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
    cout << fewestSteps(rows) << '\n';
    return 0;
}
