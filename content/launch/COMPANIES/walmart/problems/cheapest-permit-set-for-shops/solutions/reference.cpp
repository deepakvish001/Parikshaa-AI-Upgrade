#include <bits/stdc++.h>
using namespace std;

// roads[j] = {u, v, mask}. Return the smallest fee, or -1.
int minPermitFee(int n, int need, const vector<int>& shops, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> graph(n + 1);
    for (auto& r : roads) {
        graph[r[0]].push_back({r[1], r[2]});
        graph[r[1]].push_back({r[0], r[2]});
    }
    auto enough = [&](int have) {
        vector<char> seen(n + 1, 0);
        seen[1] = 1;
        vector<int> todo = {1};
        while (!todo.empty()) {
            int x = todo.back();
            todo.pop_back();
            for (auto& [y, mask] : graph[x])
                if (!seen[y] && (mask & have) == mask) {
                    seen[y] = 1;
                    todo.push_back(y);
                }
        }
        int got = 0;
        for (int c : shops) got += seen[c];
        return got >= need;
    };
    int have = (1 << 20) - 1;
    if (!enough(have)) return -1;
    for (int bit = 19; bit >= 0; bit--) {
        int smaller = have & ~(1 << bit);
        bool ok = enough(smaller);  // viz: try
        if (ok) {
            have = smaller;  // viz: drop
        }
    }
    return have;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s, need;
    cin >> n >> m >> s >> need;
    vector<int> shops(s);
    for (int& c : shops) cin >> c;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    cout << minPermitFee(n, need, shops, roads) << '\n';
    return 0;
}
