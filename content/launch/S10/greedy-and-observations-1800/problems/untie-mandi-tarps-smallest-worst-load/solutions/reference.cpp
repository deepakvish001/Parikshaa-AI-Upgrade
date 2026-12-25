#include <bits/stdc++.h>
using namespace std;

// Stalls are 1..n, h[i - 1] is stall i; each sheet is {u, v, w}. Return the smallest worst load.
long long worstLoad(const vector<long long>& h, const vector<array<int, 3>>& sheets) {
    int n = h.size();
    vector<vector<pair<int, int>>> near(n + 1);
    vector<long long> load(n + 1, 0);
    for (int i = 1; i <= n; i++) load[i] = h[i - 1];
    for (auto& s : sheets) {
        near[s[0]].push_back({s[1], s[2]});
        near[s[1]].push_back({s[0], s[2]});
        load[s[0]] += s[2];
        load[s[1]] += s[2];
    }
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    for (int i = 1; i <= n; i++) heap.push({load[i], i});
    vector<char> closed(n + 1, 0);
    long long worst = 0;
    while (!heap.empty()) {
        auto [now, i] = heap.top();
        heap.pop();
        if (closed[i]) continue;
        closed[i] = 1;
        worst = max(worst, now);  // viz: close
        for (auto [j, w] : near[i]) {
            if (closed[j]) continue;
            load[j] -= w;
            heap.push({load[j], j});  // viz: lower
        }
    }
    return worst;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    vector<array<int, 3>> sheets(m);
    for (auto& s : sheets) cin >> s[0] >> s[1] >> s[2];
    cout << worstLoad(h, sheets) << '\n';
    return 0;
}
