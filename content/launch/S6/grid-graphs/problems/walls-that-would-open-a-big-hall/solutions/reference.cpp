#include <bits/stdc++.h>
using namespace std;

// plan holds n strings of . and #. Return the number of good walls.
int goodWalls(const vector<string>& plan, int k) {
    int n = plan.size(), m = plan[0].size();
    string cells;
    for (const string& row : plan) cells += row;
    const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    auto side = [&](int v, int d) {
        int a = v / m + dr[d], b = v % m + dc[d];
        return a >= 0 && a < n && b >= 0 && b < m ? a * m + b : -1;
    };
    vector<int> label(n * m, 0), tiles = {0};
    for (int start = 0; start < n * m; start++) {
        if (cells[start] != '.' || label[start]) continue;
        int hall = tiles.size(), found = 0;
        label[start] = hall;
        vector<int> todo = {start};
        while (!todo.empty()) {
            int v = todo.back();
            todo.pop_back();
            found++;
            for (int d = 0; d < 4; d++) {
                int u = side(v, d);
                if (u >= 0 && cells[u] == '.' && !label[u]) label[u] = hall, todo.push_back(u);
            }
        }
        tiles.push_back(found);
    }
    int good = 0;
    for (int v = 0; v < n * m; v++) {
        if (cells[v] != '#') continue;
        int seen[4] = {0, 0, 0, 0}, total = 1;
        for (int d = 0; d < 4; d++) {
            int u = side(v, d);
            int hall = u < 0 ? 0 : label[u];
            if (hall && hall != seen[0] && hall != seen[1] && hall != seen[2]) {
                seen[d] = hall;
                total += tiles[hall];
            }
        }
        if (total >= k) good++;  // viz: wall
    }
    return good;
}

int main() {
    int n, m, k;
    cin >> n >> m >> k;
    vector<string> plan(n);
    for (auto& row : plan) cin >> row;
    cout << goodWalls(plan, k) << '\n';
    return 0;
}
