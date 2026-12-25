#include <bits/stdc++.h>
using namespace std;

// faulty[0] is junction 1; belts holds {u, v, w}. Return T or -1.
long long guaranteedTime(int n, int k, const string& faulty, const vector<array<int, 3>>& belts) {
    int wide = k + 1;
    vector<vector<pair<int, int>>> back(n + 1);
    vector<int> out(n + 1, 0);
    for (const auto& [u, v, w] : belts) {
        back[v].push_back({u, w});
        out[u]++;
    }
    vector<long long> best((size_t)(n + 1) * wide, LLONG_MAX), worst((size_t)(n + 1) * wide, 0);
    vector<int> seen((size_t)(n + 1) * wide, 0);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    auto relax = [&](int state, long long value) {
        if (value < best[state]) {
            best[state] = value;
            heap.push({value, state});
        }
    };
    for (int j = 0; j < wide; j++) relax(n * wide + j, 0);
    int goal = wide + k;
    while (!heap.empty()) {
        auto [d, state] = heap.top();
        heap.pop();
        if (d > best[state]) continue;
        if (state == goal) return (int)d;
        int v = state / wide, j = state % wide;  // viz: pop
        for (const auto& [u, w] : back[v]) {
            if (u == n) continue;
            int here = u * wide + j;
            if (faulty[u - 1] == '0') {
                relax(here, d + w);
                continue;
            }
            if (j < k) relax(here + 1, d + w);
            seen[here]++;
            worst[here] = std::max(worst[here], d + w);
            if (seen[here] == out[u]) relax(here, worst[here]);
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    string faulty;
    cin >> n >> m >> k >> faulty;
    vector<array<int, 3>> belts(m);
    for (auto& [u, v, w] : belts) cin >> u >> v >> w;
    cout << guaranteedTime(n, k, faulty, belts) << '\n';
    return 0;
}
