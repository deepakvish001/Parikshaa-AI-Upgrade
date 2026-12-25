#include <bits/stdc++.h>
using namespace std;

// rules holds {a, b, len, d} with pages counted from 1. Return {t, f}.
pair<int, int> firstClash(int n, const vector<array<long long, 4>>& rules) {
    int levels = 1;
    while ((1 << levels) <= n) levels++;
    vector<vector<int>> parent(levels, vector<int>(n)), weight(levels, vector<int>(n, 1));
    vector<vector<long long>> gap(levels, vector<long long>(n, 0));
    for (auto& row : parent) iota(row.begin(), row.end(), 0);
    int freePages = n;
    // returns the root of x and writes value[x] - value[root]
    auto root = [&](int k, int x, long long& total) {
        auto& up = parent[k];
        auto& off = gap[k];
        total = 0;
        while (up[x] != x) {
            int p = up[x];
            if (up[p] != p) {
                off[x] += off[p];
                up[x] = up[p];
            }
            total += off[x];
            x = up[x];
        }
        return x;
    };
    vector<array<int, 3>> todo;
    for (int number = 0; number < (int)rules.size(); number++) {
        int a = rules[number][0] - 1, b = rules[number][1] - 1, len = rules[number][2];
        long long d = rules[number][3];
        int before = freePages, k = 0;
        while ((2 << k) <= len) k++;
        int tail = len - (1 << k);
        todo = {{k, a, b}, {k, a + tail, b + tail}};
        while (!todo.empty()) {
            auto [level, x, y] = todo.back();
            todo.pop_back();
            long long px, py;
            int rx = root(level, x, px), ry = root(level, y, py);
            long long need = d + px - py;  // value[ry] - value[rx]
            if (rx == ry) {
                if (need != 0) return {number + 1, before};  // viz: clash
                continue;
            }
            if (weight[level][rx] < weight[level][ry]) {
                swap(rx, ry);
                need = -need;
            }
            parent[level][ry] = rx;
            gap[level][ry] = need;
            weight[level][rx] += weight[level][ry];
            if (level == 0) {
                freePages--;  // viz: join
            } else {
                int half = 1 << (level - 1);
                todo.push_back({level - 1, x, y});
                todo.push_back({level - 1, x + half, y + half});
            }
        }
    }
    return {0, freePages};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<long long, 4>> rules(q);
    for (auto& r : rules) cin >> r[0] >> r[1] >> r[2] >> r[3];
    auto [t, f] = firstClash(n, rules);
    cout << t << ' ' << f << '\n';
    return 0;
}
