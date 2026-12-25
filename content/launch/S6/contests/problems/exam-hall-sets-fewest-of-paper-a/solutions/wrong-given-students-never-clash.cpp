#include <bits/stdc++.h>
using namespace std;

struct Rule {
    int u, v, w;
};

// given holds {student, 'A' or 'B'}. Return the number or -1.
int fewestA(int n, const vector<Rule>& rules, const vector<pair<int, char>>& given) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (const Rule& r : rules) {
        near[r.u].push_back({r.v, r.w});
        near[r.v].push_back({r.u, r.w});
    }
    vector<int> fixed(n + 1, -1), side(n + 1, -1), group;
    for (auto [x, s] : given) fixed[x] = s == 'A' ? 0 : 1;
    int total = 0;
    for (int start = 1; start <= n; start++) {
        if (side[start] >= 0) continue;
        side[start] = 0;
        group.assign(1, start);
        int size[2] = {0, 0};
        bool flip[2] = {false, false};
        for (size_t head = 0; head < group.size(); head++) {
            int u = group[head];
            size[side[u]]++;
            if (fixed[u] >= 0 && !flip[0] && !flip[1]) flip[side[u] ^ fixed[u]] = true;
            for (auto [v, w] : near[u]) {
                if (side[v] < 0) {
                    side[v] = side[u] ^ w;  // viz: colour
                    group.push_back(v);
                } else if (side[v] != (side[u] ^ w)) {
                    return -1;
                }
            }
        }
        if (flip[0] && flip[1]) return -1;
        total += flip[0] ? size[0] : flip[1] ? size[1] : min(size[0], size[1]);  // viz: group
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<Rule> rules(m);
    for (Rule& r : rules) cin >> r.u >> r.v >> r.w;
    vector<pair<int, char>> given(k);
    for (auto& [x, s] : given) cin >> x >> s;
    cout << fewestA(n, rules, given) << '\n';
    return 0;
}
