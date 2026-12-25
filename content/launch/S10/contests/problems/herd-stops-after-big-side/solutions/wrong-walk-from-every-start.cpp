#include <bits/stdc++.h>
using namespace std;

// paths holds pairs {u, v}. Return the stopping camp for start 1, 2, ..., n.
vector<int> stopCamps(int n, const vector<pair<int, int>>& paths) {
    vector<vector<int>> adj(n + 1);
    for (auto& p : paths) {
        adj[p.first].push_back(p.second);
        adj[p.second].push_back(p.first);
    }
    vector<int> parent(n + 1, 0), order = {1}, below(n + 1, 1);
    for (size_t i = 0; i < order.size(); i++) {
        int x = order[i];
        for (int y : adj[x])
            if (y != parent[x]) {
                parent[y] = x;
                order.push_back(y);
            }
    }
    for (int i = n - 1; i > 0; i--) below[parent[order[i]]] += below[order[i]];
    vector<int> first(n + 1, 0), second(n + 1, 0);
    for (int x = 1; x <= n; x++) {
        int a = 0, b = 0, aSize = 0, bSize = 0;
        for (int y : adj[x]) {
            int s = parent[y] == x ? below[y] : n - below[x];
            if (s > aSize || (s == aSize && y < a)) {
                b = a, bSize = aSize;
                a = y, aSize = s;
            } else if (s > bSize || (s == bSize && y < b)) {
                b = y, bSize = s;
            }
        }
        first[x] = a, second[x] = b;
    }
    vector<int> known(2 * n + 2, 0), trail, answer;
    for (int start = 1; start <= n; start++) {
        int state = 2 * start;
        trail.clear();
        while (!known[state]) {
            int x = state >> 1;
            int y = state & 1 ? second[x] : first[x];  // viz: walk
            trail.push_back(state);
            if (!y) {
                known[state] = x;
                break;
            }
            state = 2 * y + (first[y] == x);
        }
        answer.push_back(known[state]);
        for (int s : trail) known[s] = 0;
        known[state] = 0;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> paths(n - 1);
    for (auto& p : paths) cin >> p.first >> p.second;
    for (int x : stopCamps(n, paths)) cout << x << ' ';
    cout << '\n';
    return 0;
}
