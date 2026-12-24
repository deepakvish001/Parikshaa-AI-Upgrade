#include <bits/stdc++.h>
using namespace std;

// roads are pairs {u, v}. Return false for no loop, else fill good with the road numbers.
bool roadsToClose(int n, const vector<pair<int, int>>& roads, vector<int>& good) {
    vector<vector<pair<int, int>>> after(n + 1);
    for (int i = 0; i < (int)roads.size(); i++) after[roads[i].first].push_back({roads[i].second, i});
    vector<int> state(n + 1, 0), came(n + 1, -1), at(n + 1, 0), loop;
    for (int s = 1; s <= n && loop.empty(); s++) {
        if (state[s]) continue;
        state[s] = 1;
        vector<int> stack = {s};
        while (!stack.empty() && loop.empty()) {
            int a = stack.back();
            if (at[a] == (int)after[a].size()) {
                state[a] = 2;
                stack.pop_back();
                continue;
            }
            auto [b, i] = after[a][at[a]++];
            if (state[b] == 0) {
                state[b] = 1;
                came[b] = i;
                stack.push_back(b);
            } else if (state[b] == 1) {
                loop.push_back(i);
                while (a != b) {
                    loop.push_back(came[a]);
                    a = roads[came[a]].first;
                }
            }
        }
    }
    if (loop.empty()) return false;
    vector<int> start(n + 1, 0);
    for (auto& road : roads) start[road.second]++;
    loop.resize(1);
    for (int closed : loop) {
        vector<int> into = start, order;
        into[roads[closed].second]--;  // viz: close
        for (int t = 1; t <= n; t++)
            if (into[t] == 0) order.push_back(t);
        for (size_t k = 0; k < order.size(); k++)
            for (auto [b, i] : after[order[k]])
                if (i != closed && --into[b] == 0) order.push_back(b);
        if ((int)order.size() == n) good.push_back(closed + 1);  // viz: good
    }
    sort(good.begin(), good.end());
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> roads(m);
    for (auto& [u, v] : roads) cin >> u >> v;
    vector<int> good;
    if (!roadsToClose(n, roads, good)) {
        cout << -1 << '\n';
    } else {
        cout << good.size();
        for (int i : good) cout << ' ' << i;
        cout << '\n';
    }
    return 0;
}
