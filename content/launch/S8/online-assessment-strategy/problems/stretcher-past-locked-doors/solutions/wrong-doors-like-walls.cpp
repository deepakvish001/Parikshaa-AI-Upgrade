#include <bits/stdc++.h>
using namespace std;

// Return {doors, moves}, or {-1, -1} when T cannot be reached.
pair<int, int> stretcherRoute(const vector<string>& grid) {
    int r = grid.size(), c = grid[0].size();
    const long long big = 1000000;
    string cells;
    for (const string& row : grid) cells += row;
    vector<long long> best(r * c, LLONG_MAX);
    int start = cells.find('S');
    best[start] = 0;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    heap.push({0, start});
    const int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    while (!heap.empty()) {
        auto [cost, at] = heap.top();
        heap.pop();
        if (cost > best[at]) continue;
        if (cells[at] == 'T') return {(int)(cost / big), (int)(cost % big)};  // viz: pop
        for (int d = 0; d < 4; d++) {
            int a = at / c + dr[d], b = at % c + dc[d];
            if (a < 0 || a >= r || b < 0 || b >= c || cells[a * c + b] == '#' || cells[a * c + b] == 'D') continue;
            int to = a * c + b;
            long long add = cost + 1 + (cells[to] == 'D' ? big : 0);
            if (add < best[to]) {
                best[to] = add;
                heap.push({add, to});
            }
        }
    }
    return {-1, -1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (auto& row : grid) cin >> row;
    auto [doors, moves] = stretcherRoute(grid);
    if (doors < 0) cout << -1 << '\n';
    else cout << doors << ' ' << moves << '\n';
    return 0;
}
