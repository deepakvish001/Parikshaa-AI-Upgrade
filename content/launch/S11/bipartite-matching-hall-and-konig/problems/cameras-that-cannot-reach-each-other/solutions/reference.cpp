#include <bits/stdc++.h>
using namespace std;

bool augment(int u, const vector<vector<int>>& adj, vector<int>& taker, vector<char>& seen) {
    for (int v : adj[u]) {
        if (seen[v]) continue;
        seen[v] = 1;
        if (taker[v] < 0 || augment(taker[v], adj, taker, seen)) {
            taker[v] = u;
            return true;
        }
    }
    return false;
}

// doors holds {u, v}, rooms numbered from 1. Return the chosen rooms.
vector<int> cameraRooms(int n, const vector<pair<int, int>>& doors) {
    vector<vector<int>> out(n), adj(n);
    for (auto& d : doors) out[d.first - 1].push_back(d.second - 1);
    vector<vector<char>> reach(n, vector<char>(n, 0));
    for (int s = 0; s < n; s++) {
        vector<int> stack = {s};
        reach[s][s] = 1;
        while (!stack.empty()) {
            int u = stack.back();
            stack.pop_back();
            for (int w : out[u])
                if (!reach[s][w]) {
                    reach[s][w] = 1;
                    stack.push_back(w);
                }
        }
    }
    vector<int> reps;
    for (int v = 0; v < n; v++) {
        bool first = true;
        for (int u = 0; u < v; u++)
            if (reach[u][v] && reach[v][u]) first = false;
        if (first) reps.push_back(v);
    }
    for (int u : reps)
        for (int v : reps)
            if (u != v && reach[u][v]) adj[u].push_back(v);
    vector<int> taker(n, -1);
    vector<char> matched(n, 0), left(n, 0), right(n, 0);
    for (int u : reps) {
        vector<char> seen(n, 0);
        if (augment(u, adj, taker, seen)) matched[u] = 1;
    }
    for (int v = 0; v < n; v++)
        if (taker[v] >= 0) matched[taker[v]] = 1;
    vector<int> todo;
    for (int u : reps)
        if (!matched[u]) {
            left[u] = 1;
            todo.push_back(u);
        }
    while (!todo.empty()) {
        int u = todo.back();
        todo.pop_back();
        for (int v : adj[u]) {
            right[v] = 1;
            int w = taker[v];
            if (w >= 0 && !left[w]) {
                left[w] = 1;
                todo.push_back(w);
            }
        }
    }
    vector<int> chosen;
    for (int v : reps)
        if (left[v] && !right[v]) chosen.push_back(v + 1);  // viz: pick
    return chosen;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> doors(m);
    for (auto& d : doors) cin >> d.first >> d.second;
    vector<int> rooms = cameraRooms(n, doors);
    cout << rooms.size() << '\n';
    for (size_t i = 0; i < rooms.size(); i++) cout << rooms[i] << (i + 1 < rooms.size() ? ' ' : '\n');
    return 0;
}
