#include <bits/stdc++.h>
using namespace std;

// dye[i] is for loom i (index 0 unused); joins holds {a, b}; questions holds {u, c}.
vector<int> firstJoin(int n, const vector<int>& dye, const vector<pair<int, int>>& joins,
                      const vector<pair<int, int>>& questions) {
    const int never = 1000000000;
    vector<int> parent(n + 1), tail(n + 1), after(n + 1, 0), seam(n + 1, never);
    for (int i = 0; i <= n; i++) parent[i] = tail[i] = i;
    auto root = [&](int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    };
    int t = 0;
    for (auto [a, b] : joins) {
        t++;
        a = root(a);
        b = root(b);
        if (a != b) {
            parent[b] = a;
            after[tail[a]] = b;
            seam[tail[a]] = t;  // viz: join
            tail[a] = tail[b];
        }
    }
    vector<int> place(n + 1), line;
    for (int r = 1; r <= n; r++) {
        if (parent[r] != r) continue;
        for (int w = r; w; w = after[w]) {
            place[w] = (int)line.size();
            line.push_back(w);
        }
    }
    vector<vector<int>> table(1, vector<int>(n));
    for (int i = 0; i < n; i++) table[0][i] = seam[line[i]];
    for (int width = 1; 2 * width <= n; width *= 2) {
        const vector<int>& row = table.back();
        vector<int> next_row(row.size() - width);
        for (size_t i = 0; i < next_row.size(); i++) next_row[i] = std::max(row[i], row[i + width]);
        table.push_back(next_row);
    }
    auto highest = [&](int from, int to) {
        int level = __lg(to - from);
        return std::max(table[level][from], table[level][to - (1 << level)]);
    };
    vector<vector<int>> spots(n + 1);
    for (int i = 0; i < n; i++) spots[dye[line[i]]].push_back(i);
    vector<int> out;
    for (auto [u, c] : questions) {
        int here = place[u];
        const vector<int>& found = spots[c];
        int k = (int)(lower_bound(found.begin(), found.end(), here) - found.begin());
        int best = never;
        bool right = k < (int)found.size(), left = k > 0;
        if (right && found[k] == here) best = 0;
        else if (right && (!left || found[k] - here <= here - found[k - 1])) best = highest(here, found[k]);
        else if (left) best = highest(found[k - 1], here);
        out.push_back(best < never ? best : -1);  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> dye(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> dye[i];
    vector<pair<int, int>> joins(m), questions(q);
    for (auto& p : joins) cin >> p.first >> p.second;
    for (auto& p : questions) cin >> p.first >> p.second;
    for (int x : firstJoin(n, dye, joins, questions)) cout << x << '\n';
    return 0;
}
