#include <bits/stdc++.h>
using namespace std;

// Return the fewest minutes from corner 1 to corner n with a battery of b units, or -1.
int fewestMinutes(int n, const vector<pair<int, int>>& lanes, const vector<int>& shops, int b) {
    vector<vector<int>> adj(n + 1);
    for (auto [x, y] : lanes) {
        adj[x].push_back(y);
        adj[y].push_back(x);
    }
    vector<char> shop(n + 1, 0);
    for (int s : shops) shop[s] = 1;
    int w = b + 1;
    vector<int> d((n + 1) * w, -1);
    int start = w + b;
    d[start] = 0;
    vector<int> order = {start};
    for (size_t head = 0; head < order.size(); head++) {
        int state = order[head], u = state / w, units = state % w;
        if (u == n) return d[state];
        auto go = [&](int nxt) {
            int base = nxt / w * w;
            if (*max_element(d.begin() + base, d.begin() + base + w) < 0) {
                d[nxt] = d[state] + 1;  // viz: go
                order.push_back(nxt);
            }
        };
        if (units)
            for (int v : adj[u]) go(v * w + units - 1);
        if (shop[u]) go(u * w + b);
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, b;
    cin >> n >> m >> k >> b;
    vector<int> shops(k);
    for (int& s : shops) cin >> s;
    vector<pair<int, int>> lanes(m);
    for (auto& p : lanes) cin >> p.first >> p.second;
    cout << fewestMinutes(n, lanes, shops, b) << '\n';
    return 0;
}
