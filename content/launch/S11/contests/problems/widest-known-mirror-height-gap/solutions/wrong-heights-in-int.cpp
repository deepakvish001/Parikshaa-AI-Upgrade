#include <bits/stdc++.h>
using namespace std;

// each reading is {u, v, d}: height[v] - height[u] = d. Return the largest known difference.
long long widestGap(int n, const vector<array<int, 3>>& readings) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto& r : readings) {
        near[r[0]].push_back({r[1], r[2]});
        near[r[1]].push_back({r[0], -r[2]});
    }
    vector<int> height(n + 1, 0);
    vector<char> seen(n + 1, 0);
    long long best = 0;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        seen[start] = 1;
        vector<int> order = {start};
        long long low = 0, high = 0;
        for (size_t i = 0; i < order.size(); i++) {
            int x = order[i];
            for (auto [y, d] : near[x]) {
                if (seen[y]) continue;
                seen[y] = 1;
                height[y] = height[x] + d;  // viz: set
                low = std::min(low, (long long)height[y]);
                high = std::max(high, (long long)height[y]);
                order.push_back(y);
            }
        }
        best = std::max(best, high - low);
    }
    return best;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> readings(m);
    for (auto& r : readings) cin >> r[0] >> r[1] >> r[2];
    cout << widestGap(n, readings) << '\n';
    return 0;
}
