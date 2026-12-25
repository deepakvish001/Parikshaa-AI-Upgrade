#include <bits/stdc++.h>
using namespace std;

typedef bitset<500> Row;

// panel[i][j] is '1' for a dark square. Return the passes as {rows, columns}.
vector<pair<string, string>> routerPasses(const vector<string>& panel) {
    int n = panel.size(), m = panel[0].size();
    vector<Row> basis(m);
    vector<int> id(m, -1);
    vector<string> patterns;
    vector<Row> member(n);
    for (int i = 0; i < n; i++) {
        Row v, used;
        for (int j = 0; j < m; j++)
            if (panel[i][j] == '1') v[j] = 1;
        for (int j = 0; j < m; j++) {
            if (!v[j]) continue;
            if (id[j] >= 0) {
                v ^= basis[j];  // viz: reduce
                used.flip(id[j]);
                continue;
            }
            int k = patterns.size();
            basis[j] = v;
            id[j] = k;
            string pattern(m, '0');
            for (int c = 0; c < m; c++)
                if (v[c]) pattern[c] = '1';
            patterns.push_back(pattern);  // viz: keep
            used.set(k);
            break;
        }
        member[i] = used;
    }
    vector<pair<string, string>> passes;
    for (int k = 0; k < (int)patterns.size(); k++) {
        string rows(n, '0');
        for (int i = 0; i < n; i++)
            if (member[i][k]) rows[i] = '1';
        passes.push_back({rows, patterns[k]});
    }
    return passes;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> panel(n);
    for (auto& s : panel) cin >> s;
    auto passes = routerPasses(panel);
    cout << passes.size() << '\n';
    for (auto& p : passes) cout << p.first << ' ' << p.second << '\n';
    return 0;
}
