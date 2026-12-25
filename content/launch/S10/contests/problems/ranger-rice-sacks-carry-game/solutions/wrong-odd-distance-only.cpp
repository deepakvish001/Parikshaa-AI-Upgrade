#include <bits/stdc++.h>
using namespace std;

struct Event {
    int kind, u, x;
};

// parent[i] for camps i = 2..n, sacks[i] for camps 1..n. Return one letter per game.
string sackGame(int n, const vector<int>& parent, const vector<int>& sacks, int k, const vector<Event>& events) {
    vector<vector<int>> children(n + 1);
    for (int i = 2; i <= n; i++) children[parent[i]].push_back(i);
    vector<int> depth(n + 1, 0), enter(n + 1, 0), sz(n + 1, 1), order, todo = {1};
    while (!todo.empty()) {
        int u = todo.back();
        todo.pop_back();
        enter[u] = order.size();
        order.push_back(u);
        for (int c : children[u]) {
            depth[c] = depth[u] + 1;
            todo.push_back(c);
        }
    }
    for (int i = n - 1; i > 0; i--) sz[parent[order[i]]] += sz[order[i]];
    k = 1;
    int m = 2 * k;
    vector<int> tree((size_t)(n + 1) * m, 0), now(n + 1, 0);
    auto change = [&](int u, int x) {
        int delta = now[u] ^ x;
        now[u] = x;
        if (!delta) return;
        for (int j = 0; j < k; j++) {
            int lane = ((depth[u] - 1 - j) % m + m) % m;
            for (int i = enter[u] + 1; i <= n; i += i & -i) tree[(size_t)i * m + lane] ^= delta;
        }
    };
    auto prefix = [&](int i, int lane) {
        int total = 0;
        for (; i > 0; i &= i - 1) total ^= tree[(size_t)i * m + lane];
        return total;
    };
    for (int u = 1; u <= n; u++) change(u, sacks[u]);
    string out;
    for (const Event& e : events) {
        if (e.kind == 1) {
            change(e.u, e.x);  // viz: put
        } else {
            int lane = depth[e.u] % m;
            int value = prefix(enter[e.u] + sz[e.u], lane) ^ prefix(enter[e.u], lane);
            out += value ? 'A' : 'B';  // viz: game
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, k;
    cin >> n >> q >> k;
    vector<int> parent(n + 1, 0), sacks(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) cin >> sacks[i];
    vector<Event> events(q);
    for (auto& e : events) {
        cin >> e.kind >> e.u;
        e.x = 0;
        if (e.kind == 1) cin >> e.x;
    }
    cout << sackGame(n, parent, sacks, k, events) << '\n';
    return 0;
}
