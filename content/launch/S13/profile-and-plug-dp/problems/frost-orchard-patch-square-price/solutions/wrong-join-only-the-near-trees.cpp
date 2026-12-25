#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

struct Move {
    int after;    // the new border, 3 bits a tree
    int to[8];    // the new number of every old group, -1 if it left the border
    int groups;   // how many old groups, with group 0
    int fresh;    // the group of the new tree
};

Move makeMove(int border, int c, int j, bool alive) {
    int raw[8], top = 0;
    for (int t = 0; t < c; t++) {
        raw[t] = border >> (3 * t) & 7;
        top = max(top, raw[t]);
    }
    top++;
    int up = raw[j], left = j > 0 ? raw[j - 1] : 0;
    raw[j] = 0;
    int same[8];
    for (int g = 0; g < top; g++) same[g] = g;
    same[top] = top;
    if (alive) {
        if (up && !left) same[up] = top;
        if (left) same[left] = top;
        raw[j] = top;
    }
    int name[8], used = 1;
    for (int g = 1; g < 8; g++) name[g] = -1;
    name[0] = 0;
    Move m;
    m.after = 0;
    for (int t = 0; t < c; t++) {
        int g = same[raw[t]];
        if (name[g] < 0) name[g] = used++;
        m.after |= name[g] << (3 * t);
    }
    m.groups = top;
    for (int g = 0; g < top; g++) m.to[g] = name[same[g]];
    m.fresh = alive ? name[top] : 0;
    return m;
}

// Return the expected money modulo 998244353.
int expectedIncome(int r, int c, const vector<vector<int>>& crates, const vector<vector<int>>& survive) {
    typedef array<array<long long, 6>, 6> Table;  // expected product of the crates of two groups; group 0 is the number 1
    long long inverse = 1;
    for (long long e = MOD - 2, base = 100; e > 0; e /= 2, base = base * base % MOD)
        if (e & 1) inverse = inverse * base % MOD;
    vector<int> where(1 << (3 * c), -1), keys(1, 0);
    vector<Table> tables(1);
    for (auto& row : tables[0]) row.fill(0);
    tables[0][0][0] = 1;
    long long answer = 0, scale = 1;
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            long long w = crates[i][j], gone = 0;
            vector<int> newKeys;
            vector<Table> newTables;
            for (size_t s = 0; s < keys.size(); s++) {
                for (int alive = 0; alive < 2; alive++) {
                    long long chance = alive ? survive[i][j] : 100 - survive[i][j];
                    if (chance == 0) continue;
                    Move m = makeMove(keys[s], c, j, alive == 1);
                    if (where[m.after] < 0) {
                        where[m.after] = newKeys.size();
                        newKeys.push_back(m.after);
                        newTables.emplace_back();
                        for (auto& row : newTables.back()) row.fill(0);
                    }
                    const Table& old = tables[s];
                    Table& now = newTables[where[m.after]];
                    for (int a = 0; a < m.groups; a++) {
                        int x = m.to[a];
                        if (x < 0) {
                            gone = (gone + chance * old[a][a]) % MOD;
                            continue;
                        }
                        for (int b = 0; b < m.groups; b++) {
                            int y = m.to[b];
                            if (y >= 0) now[x][y] = (now[x][y] + chance * old[a][b]) % MOD;
                        }
                    }
                    if (alive) {
                        int f = m.fresh;
                        for (int b = 0; b < m.groups; b++) {
                            int y = m.to[b];
                            long long extra = chance * w * old[0][b] % MOD;
                            now[f][y] = (now[f][y] + extra) % MOD;
                            now[y][f] = (now[y][f] + extra) % MOD;
                        }
                        now[f][f] = (now[f][f] + chance * w * w % MOD * old[0][0]) % MOD;
                    }
                }
            }
            scale = scale * inverse % MOD;
            answer = (answer + gone * scale) % MOD;
            for (int key : newKeys) where[key] = -1;
            keys.swap(newKeys);
            tables.swap(newTables);  // viz: tree
        }
    }
    for (const Table& t : tables)
        for (int a = 1; a < 6; a++) answer = (answer + t[a][a] * scale) % MOD;
    return (int)answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<vector<int>> crates(r, vector<int>(c)), survive(r, vector<int>(c));
    for (auto& row : crates)
        for (int& x : row) cin >> x;
    for (auto& row : survive)
        for (int& x : row) cin >> x;
    cout << expectedIncome(r, c, crates, survive) << '\n';
    return 0;
}
