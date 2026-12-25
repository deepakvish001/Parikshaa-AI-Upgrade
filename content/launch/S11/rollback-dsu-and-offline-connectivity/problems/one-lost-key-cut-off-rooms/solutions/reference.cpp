#include <bits/stdc++.h>
using namespace std;

struct Door {
    int u, v, c;
};
struct Saved {
    int child, was, good;
};
// stairs holds the rooms with a stairway. Return k numbers.
vector<int> strandedRooms(int n, int k, const vector<Door>& doors, const vector<int>& stairs) {
    vector<int> parent(n + 1), sz(n + 1, 1), safe(n + 1, 0), out(k);
    for (int i = 0; i <= n; i++) parent[i] = i;
    for (int room : stairs) safe[room] = 1;
    int good = stairs.size();
    vector<Saved> history;
    vector<vector<pair<int, int>>> byKey(k + 1);
    auto join = [&](int u, int v) {
        while (parent[u] != u) u = parent[u];
        while (parent[v] != v) v = parent[v];
        if (u == v) return;
        if (sz[u] < sz[v]) swap(u, v);
        history.push_back({v, safe[u], good});
        if (safe[u] != safe[v]) {
            good += safe[u] ? sz[v] : sz[u];  // viz: gain
            safe[u] = 1;
        }
        parent[v] = u;  // viz: join
        sz[u] += sz[v];
    };
    auto undo = [&](size_t mark) {
        while (history.size() > mark) {
            Saved s = history.back();
            history.pop_back();
            int top = parent[s.child];
            sz[top] -= sz[s.child];
            safe[top] = s.was;
            parent[s.child] = s.child;
            good = s.good;
        }
    };
    auto addKeys = [&](int first, int last) {
        for (int c = first; c <= last; c++)
            for (auto [u, v] : byKey[c]) join(u, v);
    };
    function<void(int, int)> solve = [&](int low, int high) {
        if (low == high) {
            out[low - 1] = n - good;  // viz: key
            return;
        }
        int mid = (low + high) / 2;
        size_t mark = history.size();
        addKeys(mid + 1, high);
        solve(low, mid);
        undo(mark);
        addKeys(low, mid);
        solve(mid + 1, high);
        undo(mark);
    };
    for (const Door& d : doors) byKey[d.c].push_back({d.u, d.v});
    addKeys(0, 0);
    solve(1, k);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, e;
    cin >> n >> m >> k >> e;
    vector<int> stairs(e);
    for (int& x : stairs) cin >> x;
    vector<Door> doors(m);
    for (Door& d : doors) cin >> d.u >> d.v >> d.c;
    for (int x : strandedRooms(n, k, doors, stairs)) cout << x << ' ';
    cout << '\n';
    return 0;
}
