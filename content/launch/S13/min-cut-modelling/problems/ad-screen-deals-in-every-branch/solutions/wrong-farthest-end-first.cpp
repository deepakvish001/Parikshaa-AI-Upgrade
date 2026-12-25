#include <bits/stdc++.h>
using namespace std;

// parent[i] and cost[i] for i = 1..n (parent[1] = 0), deals: {v, u, p}. Return the n profits.
vector<long long> bestBranches(int n, const vector<int>& parent, const vector<int>& cost,
                               const vector<array<int, 3>>& deals) {
    vector<int> depth(n + 1, 0);
    for (int x = 2; x <= n; x++) depth[x] = depth[parent[x]] + 1;
    vector<priority_queue<pair<int, int>>> waiting(n + 1);
    for (auto& [v, u, p] : deals) waiting[v].push({depth[u], p});
    vector<long long> best(n + 1, 0);
    for (int x = n; x >= 1; x--) {
        auto& heap = waiting[x];
        int left = cost[x];
        while (left > 0 && !heap.empty()) {
            vector<pair<int, int>> all;
            while (!heap.empty()) {
                all.push_back(heap.top());
                heap.pop();
            }
            int paid = min(left, all.back().second);
            left -= paid;
            all.back().second -= paid;
            if (all.back().second == 0) all.pop_back();
            for (auto& one : all) heap.push(one);
        }
        long long kept = 0;
        while (!heap.empty() && heap.top().first == depth[x]) {
            kept += heap.top().second;
            heap.pop();
        }
        best[x] += kept;  // viz: station
        int up = parent[x];
        best[up] += best[x];
        if (heap.size() > waiting[up].size()) swap(heap, waiting[up]);
        while (!heap.empty()) {
            waiting[up].push(heap.top());
            heap.pop();
        }
    }
    return vector<long long>(best.begin() + 1, best.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> parent(n + 1, 0), cost(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) cin >> cost[i];
    vector<array<int, 3>> deals(m);
    for (auto& [v, u, p] : deals) cin >> v >> u >> p;
    vector<long long> answer = bestBranches(n, parent, cost, deals);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
