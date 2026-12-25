#include <bits/stdc++.h>
using namespace std;

// Lane i joins u[i] and v[i], takes w[i] minutes and belongs to club c[i]. Return the minutes or -1.
long long quickestWalk(int n, const vector<int>& u, const vector<int>& v, const vector<int>& w, const vector<int>& c) {
    vector<vector<array<int, 3>>> lanes(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        lanes[u[i]].push_back({v[i], w[i], c[i]});
        lanes[v[i]].push_back({u[i], w[i], c[i]});
    }
    vector<int> arrivals(n + 1, 0), cameBy(n + 1, 0);
    priority_queue<tuple<long long, int, int>, vector<tuple<long long, int, int>>, greater<tuple<long long, int, int>>> queue;
    queue.push({0, 1, 0});
    while (!queue.empty()) {
        auto [time, at, club] = queue.top();
        queue.pop();
        if (arrivals[at] == 2 || (arrivals[at] == 1 && cameBy[at] == club)) continue;
        arrivals[at]++;
        cameBy[at] = club;  // viz: open
        if (at == n) return (int)time;
        for (auto& [to, minutes, other] : lanes[at])
            if (other != club && arrivals[to] < 2) queue.push({time + minutes, to, other});
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m), w(m), c(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> w[i] >> c[i];
    cout << quickestWalk(n, u, v, w, c) << '\n';
    return 0;
}
