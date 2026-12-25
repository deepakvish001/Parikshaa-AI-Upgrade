#include <bits/stdc++.h>
using namespace std;

// dish: the dish rooms; edges: the cables. Return the smallest number of vital cables.
int vitalLinks(int n, const vector<int>& dish, const vector<pair<int, int>>& edges) {
    vector<vector<pair<int, int>>> head(n + 1);
    for (int i = 0; i < (int)edges.size(); i++) {
        head[edges[i].first].push_back({edges[i].second, i});
        head[edges[i].second].push_back({edges[i].first, i});
    }
    vector<int> below(n + 1), disc(n + 1), low(n + 1), far(n + 1), at(n + 1), via(n + 1, -1);
    for (int d : dish) below[d] = 1;
    int k = dish.size(), timer = 1, total = 0, longest = 0;
    disc[1] = low[1] = 1;
    vector<int> st{1};
    while (!st.empty()) {
        int x = st.back();
        if (at[x] < (int)head[x].size()) {
            auto [y, i] = head[x][at[x]++];
            if (i == via[x]) continue;
            if (!disc[y]) {
                disc[y] = low[y] = ++timer;
                via[y] = i;
                st.push_back(y);
            } else low[x] = min(low[x], disc[y]);
            continue;
        }
        st.pop_back();
        if (st.empty()) break;
        int p = st.back();
        below[p] += below[x];
        low[p] = min(low[p], low[x]);
        int w = low[x] > disc[p] && below[x] > 0 && below[x] < k;  // viz: up
        total += w;
        int b = low[x] > disc[p];
        longest = max(longest, far[p] + far[x] + b);
        far[p] = max(far[p], far[x] + b);
    }
    return max(0, total - longest);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> dish(k);
    for (int& d : dish) cin >> d;
    vector<pair<int, int>> edges(m);
    for (auto& e : edges) cin >> e.first >> e.second;
    cout << vitalLinks(n, dish, edges) << '\n';
    return 0;
}
