#include <bits/stdc++.h>
using namespace std;

// Return the smallest difference, or -1.
int bestBalance(int n, const vector<pair<int, int>>& pairs) {
    vector<vector<int>> near(n + 1);
    for (auto [u, v] : pairs) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<int> side(n + 1, 0), times(n + 1, 0);
    for (int start = 1; start <= n; start++) {
        if (side[start]) continue;
        side[start] = 1;
        vector<int> group = {start};
        int lean = 0;
        for (size_t head = 0; head < group.size(); head++) {
            int v = group[head];
            lean += side[v];  // viz: paint
            for (int w : near[v]) {
                if (!side[w]) {
                    side[w] = -side[v];
                    group.push_back(w);
                } else if (side[w] == side[v]) {
                    return -1;
                }
            }
        }
        times[abs(lean)]++;
    }
    static bitset<50001> reach;
    reach.reset();
    reach[0] = 1;
    int total = 0;
    for (int value = 1; value <= n; value++) {
        int left = times[value];
        total += value * left;
        for (int pack = 1; left > 0; pack *= 2) {
            int take = std::min(pack, left);
            reach |= reach << (take * value);
            left -= take;
        }
    }
    int x = total / 2;
    while (!reach[x]) x--;
    return total - 2 * x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> pairs(m);
    for (auto& [u, v] : pairs) cin >> u >> v;
    cout << bestBalance(n, pairs) << '\n';
    return 0;
}
