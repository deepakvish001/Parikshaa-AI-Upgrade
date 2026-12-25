#include <bits/stdc++.h>
using namespace std;

// corridors holds {a, b} pairs. Return the critical rooms in increasing order.
vector<int> criticalRooms(int n, const vector<pair<int, int>>& corridors) {
    vector<vector<int>> near(n + 1);
    for (auto& c : corridors) {
        near[c.first].push_back(c.second);
        near[c.second].push_back(c.first);
    }
    vector<int> num(n + 1, 0), low(n + 1, 0), at(n + 1, 0), stack = {1};
    vector<bool> critical(n + 1, false);
    int clock = 1, rootChildren = 0;
    num[1] = low[1] = 1;
    while (!stack.empty()) {
        int u = stack.back();
        if (at[u] < (int)near[u].size()) {
            int v = near[u][at[u]++];
            if (num[v] == 0) {
                num[v] = low[v] = ++clock;
                stack.push_back(v);  // viz: enter
            } else if (stack.size() < 2 || v != stack[stack.size() - 2]) {
                low[u] = min(low[u], low[v]);
            }
        } else {
            stack.pop_back();
            if (!stack.empty()) {
                int p = stack.back();
                low[p] = min(low[p], low[u]);  // viz: leave
                if (p == 1) rootChildren++;
                else if (low[u] >= num[p]) critical[p] = true;
            }
        }
    }
    critical[1] = rootChildren >= 2;
    vector<int> answer;
    for (int u = 1; u <= n; u++) {
        if (critical[u]) answer.push_back(u);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> corridors(m);
    for (auto& c : corridors) cin >> c.first >> c.second;
    vector<int> answer = criticalRooms(n, corridors);
    cout << answer.size();
    for (int room : answer) cout << ' ' << room;
    cout << '\n';
    return 0;
}
