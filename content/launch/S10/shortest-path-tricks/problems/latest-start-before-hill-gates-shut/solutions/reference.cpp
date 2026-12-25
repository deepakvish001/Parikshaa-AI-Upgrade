#include <bits/stdc++.h>
using namespace std;

// roads holds {u, v, len, open, close}. Return the latest start minute, or -1.
long long latestStart(int n, long long deadline, const vector<array<long long, 5>>& roads) {
    vector<vector<array<long long, 4>>> near(n + 1);
    for (auto& r : roads) {
        near[r[0]].push_back({r[1], r[2], r[3], r[4]});
        near[r[1]].push_back({r[0], r[2], r[3], r[4]});
    }
    vector<long long> late(n + 1, -1);
    late[n] = deadline;
    priority_queue<pair<long long, int>> heap;
    heap.push({deadline, n});
    while (!heap.empty()) {
        auto [t, v] = heap.top();
        heap.pop();
        if (t < late[v]) continue;
        for (auto& e : near[v]) {
            long long leave = min(e[3], late[v]) - e[1];  // viz: road
            if (leave >= e[2] && leave > late[e[0]]) {
                late[e[0]] = leave;
                heap.push({leave, (int)e[0]});
            }
        }
    }
    return late[1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long deadline;
    cin >> n >> m >> deadline;
    vector<array<long long, 5>> roads(m);
    for (auto& r : roads)
        for (auto& x : r) cin >> x;
    cout << latestStart(n, deadline, roads) << '\n';
    return 0;
}
