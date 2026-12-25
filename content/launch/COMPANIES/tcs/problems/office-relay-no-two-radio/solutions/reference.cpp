#include <bits/stdc++.h>
using namespace std;

// links holds {u, v, t}. Return the fewest hops from 1 to n, or -1.
int fewestHops(int n, const vector<array<int, 3>>& links) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto& [u, v, t] : links) {
        near[u].push_back({v, t});
        near[v].push_back({u, t});
    }
    vector<int> dist(2 * n + 2, -1), order = {2};
    dist[2] = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int state = order[head];
        int here = state / 2, last = state % 2;  // viz: take
        if (here == n) return dist[state];
        for (auto [other, t] : near[here]) {
            int nxt = 2 * other + t;
            if (!(last && t) && dist[nxt] < 0) {
                dist[nxt] = dist[state] + 1;
                order.push_back(nxt);
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> links(m);
    for (auto& link : links) cin >> link[0] >> link[1] >> link[2];
    cout << fewestHops(n, links) << '\n';
    return 0;
}
