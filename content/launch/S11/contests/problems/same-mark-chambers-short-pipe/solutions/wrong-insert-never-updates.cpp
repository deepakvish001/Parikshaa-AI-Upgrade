#include <bits/stdc++.h>
using namespace std;

// parent[i] and mark[i] are for chamber i (index 0 unused). Return n answers.
vector<int> shortestPipes(int n, const vector<int>& parent, const vector<int>& mark) {
    const int far = 1000000000;
    vector<int> depth(n + 1, 0), best(n + 1, far);
    vector<unordered_map<int, int>> near(n + 1);
    for (int v = 1; v <= n; v++) {
        if (v > 1) depth[v] = depth[parent[v]] + 1;
        near[v][mark[v]] = depth[v];
    }
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        if (near[p].size() < near[v].size()) near[p].swap(near[v]);
        int found = min(best[p], best[v]);
        for (const auto& entry : near[v]) {
            auto it = near[p].find(entry.first);
            if (it != near[p].end()) {
                found = min(found, entry.second + it->second - 2 * depth[p]);
                near[p].emplace(entry.first, entry.second);
            } else {
                near[p].emplace(entry.first, entry.second);
            }
        }
        best[p] = found;
        near[v].clear();  // viz: merge
    }
    vector<int> answer(n);
    for (int v = 1; v <= n; v++) answer[v - 1] = best[v] < far ? best[v] : -1;
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> mark(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> mark[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<int> answer = shortestPipes(n, parent, mark);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
