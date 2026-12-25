#include <bits/stdc++.h>
using namespace std;

// routes holds {u, v}. Return the count of each base and then the unreachable count.
vector<int> portsServed(int n, const vector<pair<int, int>>& routes, const vector<int>& bases) {
    vector<vector<int>> adj(n + 1);
    for (auto [u, v] : routes) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> owner(n + 1, 0), queue(bases);
    sort(queue.begin(), queue.end());
    for (int b : queue) owner[b] = b;
    for (int i = 0; i < (int)queue.size(); i++) {
        int x = queue[i];
        for (int y : adj[x]) {
            if (!owner[y]) {
                owner[y] = owner[x];  // viz: claim
                queue.push_back(y);
            }
        }
    }
    vector<int> served(n + 1, 0), out;
    for (int x = 1; x <= n; x++) served[owner[x]]++;
    for (int b : bases) out.push_back(served[b]);
    out.push_back(served[0]);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<pair<int, int>> routes(m);
    for (auto& r : routes) cin >> r.first >> r.second;
    vector<int> bases(k);
    for (auto& b : bases) cin >> b;
    for (int x : portsServed(n, routes, bases)) cout << x << ' ';
    cout << '\n';
    return 0;
}
