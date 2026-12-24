#include <bits/stdc++.h>
using namespace std;

// rows holds n strings of . # A B. Return the fewest commands, or -1.
int meetMoves(const vector<string>& rows) {
    int n = rows.size(), m = rows[0].size(), size_ = n * m;
    string cells;
    for (const string& row : rows) cells += row;
    const int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1}, other[4] = {0, 1, 3, 2};
    vector<vector<int>> step(4, vector<int>(size_));
    for (int d = 0; d < 4; d++)
        for (int v = 0; v < size_; v++) {
            int a = v / m + dr[d], b = v % m + dc[d];
            step[d][v] = (a >= 0 && a < n && b >= 0 && b < m && cells[a * m + b] != '#') ? a * m + b : v;
        }
    vector<int> dist(size_ * size_, -1), line_;
    line_.push_back((int)cells.find('A') * size_ + (int)cells.find('B'));
    dist[line_[0]] = 0;
    for (size_t head = 0; head < line_.size(); head++) {
        int state = line_[head], a = state / size_, b = state % size_;
        for (int d = 0; d < 4; d++) {
            int x = step[d][a], y = step[other[d]][b];
            if (x == y) return dist[state] + 1;
            int nxt = x * size_ + y;
            if (dist[nxt] < 0) {
                dist[nxt] = dist[state] + 1;
                line_.push_back(nxt);  // viz: pair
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
    cout << meetMoves(rows) << '\n';
    return 0;
}
