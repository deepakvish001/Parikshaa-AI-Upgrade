#include <bits/stdc++.h>
using namespace std;

// parent[v] for v = 2..n, cap[v] for v = 1..n; start, stop, size have m entries.
long long mostCamels(int n, const vector<int>& parent, const vector<int>& cap, int m, const vector<int>& start,
                     const vector<int>& stop, const vector<int>& size) {
    vector<int> depth(n + 1, 0);
    for (int v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
    vector<priority_queue<pair<int, int>>> heaps(n + 1);
    vector<vector<int>> ending(n + 1);
    vector<long long> total(n + 1, 0);
    vector<int> alive = size;
    for (int i = 0; i < m; i++) {
        heaps[start[i]].push({depth[stop[i]], i});
        ending[stop[i]].push_back(i);
        total[start[i]] += size[i];
    }
    long long answer = 0;
    for (int v = n; v >= 1; v--) {
        long long over = total[v] - cap[v];  // viz: visit
        while (over > 0) {
            int i = heaps[v].top().second;
            if (depth[stop[i]] > depth[v]) {
                heaps[v].pop();
                continue;
            }
            long long home = min<long long>(over, alive[i]);
            alive[i] -= (int)home;
            over -= home;
            if (alive[i] == 0) heaps[v].pop();
        }
        if (v == 1) break;
        int p = parent[v];
        long long go = min<long long>(total[v], cap[v]);
        for (int i : ending[v]) go -= alive[i];
        total[p] += go;
        if (heaps[v].size() > heaps[p].size()) swap(heaps[v], heaps[p]);
        while (!heaps[v].empty()) {
            heaps[p].push(heaps[v].top());
            heaps[v].pop();
        }
    }
    for (int i = 0; i < m; i++) answer += alive[i];
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> parent(n + 1, 0), cap(n + 1, 0), start(m), stop(m), size(m);
    for (int v = 2; v <= n; v++) cin >> parent[v];
    for (int v = 1; v <= n; v++) cin >> cap[v];
    for (int i = 0; i < m; i++) cin >> start[i] >> stop[i] >> size[i];
    cout << mostCamels(n, parent, cap, m, start, stop, size) << '\n';
    return 0;
}
