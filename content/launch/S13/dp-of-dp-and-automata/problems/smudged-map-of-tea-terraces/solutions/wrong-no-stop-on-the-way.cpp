#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

pair<long long, long long> smudgedMaps(int m, int n, const vector<string>& grid) {
    const int FAR = 1000;
    typedef array<array<int, 5>, 5> Table;  // walks between the rows of the border column
    unordered_map<long long, int> number;
    vector<Table> tables;
    vector<array<int, 32>> known;
    auto idOf = [&](const Table& t) {
        long long key = 0;
        for (int i = 0; i < m; i++) {
            for (int j = i + 1; j < m; j++) key = key * 64 + min(t[i][j], 63);
        }
        key = key * 2 + (t[0][0] == 0);  // only needed for a map with one row
        auto [it, isNew] = number.try_emplace(key, (int)tables.size());
        if (isNew) {
            tables.push_back(t);
            known.emplace_back();
            known.back().fill(-1);
        }
        return it->second;
    };
    auto addColumn = [&](const Table& t, int mask) {
        Table f;
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < m; j++) {
                f[i][j] = FAR;
                if (!(mask >> i & 1) || !(mask >> j & 1)) continue;
                f[i][j] = i == j ? 0 : abs(i - j) == 1 ? 1 : min(FAR, t[i][j] + 2);
            }
        }
        for (int gap = 2; gap < m; gap++) {
            for (int i = 0; i + gap < m; i++) {
                bool open = true;
                for (int j = i; j <= i + gap; j++) open = open && (mask >> j & 1);
                if (open) f[i][i + gap] = f[i + gap][i] = gap;
            }
        }
        for (int z = 0; z < 0; z++) {
            for (int i = 0; i < m; i++) {
                for (int j = 0; j < m; j++) f[i][j] = min(f[i][j], f[i][z] + f[z][j]);
            }
        }
        return f;
    };

    Table nothing;
    for (auto& line : nothing) line.fill(FAR);
    vector<long long> ways(1, 1);
    idOf(nothing);
    for (int c = n - 1; c >= 0; c--) {
        int must = 0, may = 0;
        for (int r = 0; r < m; r++) {
            if (grid[r][c] == '.') must |= 1 << r;
            if (grid[r][c] != '#') may |= 1 << r;
        }
        vector<long long> after(tables.size(), 0);
        for (int s = 0; s < (int)ways.size(); s++) {
            if (!ways[s]) continue;
            for (int mask = 0; mask < 1 << m; mask++) {
                if ((mask & must) != must || (mask & may) != mask) continue;
                if (known[s][mask] < 0) {
                    int id = idOf(addColumn(tables[s], mask));
                    known[s][mask] = id;
                }
                int to = known[s][mask];
                if (to >= (int)after.size()) after.resize(tables.size(), 0);
                after[to] = (after[to] + ways[s]) % MOD;
            }
        }
        ways = after;  // viz: column
    }

    long long good = 0, total = 0;
    for (int s = 0; s < (int)ways.size(); s++) {
        int length = tables[s][0][m - 1];
        if (ways[s] && length < FAR) {
            good = (good + ways[s]) % MOD;
            total = (total + ways[s] * length) % MOD;
        }
    }
    return {good, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n;
    cin >> m >> n;
    vector<string> grid(m);
    for (auto& row : grid) cin >> row;
    auto [good, total] = smudgedMaps(m, n, grid);
    cout << good << ' ' << total << '\n';
    return 0;
}
