#include <bits/stdc++.h>
using namespace std;

struct Bridge {
    int u, v;
    char colour;
};

// Return one list per round: the starting lighthouse, then bridge numbers from 1.
vector<vector<int>> nightRounds(int n, const vector<Bridge>& bridges) {
    int m = bridges.size();
    vector<int> end(2 * m), up(m);
    vector<vector<int>> red(n + 1), white(n + 1);
    for (int e = 0; e < m; e++) {
        auto [u, v, c] = bridges[e];
        auto& side = c == 'R' ? red : white;
        side[u].push_back(2 * e);
        side[v].push_back(2 * e + 1);
        end[2 * e] = u;
        end[2 * e + 1] = v;
        up[e] = e;
    }
    vector<char> open(m, 0);
    auto find_root = [&](int x) {
        while (up[x] != x) x = up[x] = up[up[x]];
        return x;
    };
    auto join = [&](int a, int b) {
        up[a] = b;
        open[b] |= open[a];
    };
    vector<vector<array<int, 2>>> spots(n + 1);
    for (int v = 1; v <= n; v++) {
        size_t rows = max(red[v].size(), white[v].size());
        for (size_t i = 0; i < rows; i++) {
            int x = i < red[v].size() ? red[v][i] : -1;
            int y = i < white[v].size() ? white[v][i] : -1;
            spots[v].push_back({x, y});
            if (x >= 0 && y >= 0 && find_root(x >> 1) != find_root(y >> 1)) join(find_root(x >> 1), find_root(y >> 1));
        }
    }
    for (auto& rows : spots)
        for (auto& [x, y] : rows)
            if (x < 0 || y < 0) open[find_root(max(x, y) >> 1)] = 1;
    vector<int> mate(2 * m, -1);
    for (auto& rows : spots) {
        for (size_t i = 1; i < min<size_t>(2, rows.size()); i++) {
            int a = find_root(max(rows[0][0], rows[0][1]) >> 1);
            int b = find_root(max(rows[i][0], rows[i][1]) >> 1);
            if (a != b && !(open[a] && open[b])) {
                swap(rows[0][1], rows[i][1]);
                join(a, b);
            }
        }
        for (auto& [x, y] : rows)
            if (x >= 0 && y >= 0) mate[x] = y, mate[y] = x;
    }
    vector<char> done(m, 0);
    vector<vector<int>> rounds;
    vector<int> order;
    for (int h = 0; h < 2 * m; h++)
        if (mate[h] < 0) order.push_back(h);
    for (int h = 0; h < 2 * m; h += 2) order.push_back(h);
    for (int h : order) {
        if (done[h >> 1]) continue;
        vector<int> path{end[h]};
        while (h >= 0 && !done[h >> 1]) {
            done[h >> 1] = 1;
            path.push_back((h >> 1) + 1);  // viz: walk
            h = mate[h ^ 1];
        }
        rounds.push_back(path);
    }
    return rounds;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<Bridge> bridges(m);
    for (auto& b : bridges) cin >> b.u >> b.v >> b.colour;
    auto rounds = nightRounds(n, bridges);
    cout << rounds.size() << '\n';
    for (auto& r : rounds) {
        cout << r[0] << ' ' << r.size() - 1;
        for (size_t i = 1; i < r.size(); i++) cout << ' ' << r[i];
        cout << '\n';
    }
    return 0;
}
