#include <bits/stdc++.h>
using namespace std;

// lanes holds {u, v, t, p}. Return the earliest minute on planet n, or -1.
long long earliestArrival(int n, const vector<array<int, 4>>& lanes) {
    vector<vector<array<int, 3>>> adj(n + 1);
    for (auto& e : lanes) {
        adj[e[0]].push_back({e[1], e[2], e[3]});
        adj[e[1]].push_back({e[0], e[2], e[3]});
    }
    vector<long long> best(n + 1, -1);
    vector<char> done(n + 1, 0);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> pq;
    best[1] = 0;
    pq.push({0, 1});
    while (!pq.empty()) {
        auto [d, x] = pq.top();
        pq.pop();
        if (done[x]) continue;
        done[x] = 1;  // viz: settle
        for (auto& e : adj[x]) {
            int y = e[0], t = e[1], p = e[2];
            long long arrive = (d + t + p - 1) / p * p;
            if (best[y] < 0 || arrive < best[y]) {
                best[y] = arrive;  // viz: better
                pq.push({arrive, y});
            }
        }
    }
    return best[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 4>> lanes(m);
    for (auto& e : lanes) cin >> e[0] >> e[1] >> e[2] >> e[3];
    cout << earliestArrival(n, lanes) << '\n';
    return 0;
}
