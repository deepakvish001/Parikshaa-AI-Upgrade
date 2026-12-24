#include <bits/stdc++.h>
using namespace std;

long long waitingCost(int n, const vector<int>& parent, const vector<int>& u) {
    vector<vector<int>> children(n + 1);
    for (int i = 2; i <= n; i++) children[parent[i]].push_back(i);
    priority_queue<pair<int, int>> heap;
    heap.push({u[1], -1});
    long long today = 0, total = 0;
    while (!heap.empty()) {
        today++;
        vector<int> picked;
        while (!heap.empty() && picked.size() < 2) {
            int station = -heap.top().second;
            heap.pop();
            picked.push_back(station);
            total += u[station] * today;  // viz: check
        }
        for (int station : picked)
            for (int c : children[station]) heap.push({u[c], -c});
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> u(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> u[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    cout << waitingCost(n, parent, u) << '\n';
    return 0;
}
