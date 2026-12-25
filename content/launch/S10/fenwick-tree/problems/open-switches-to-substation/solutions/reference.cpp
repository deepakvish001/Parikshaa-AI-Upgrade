#include <bits/stdc++.h>
using namespace std;

// parent[v] is the parent of point v (v >= 2); ops[k] is {t, v}. Return the type 2 answers.
vector<int> openSwitches(int n, const vector<int>& parent, const vector<array<int, 2>>& ops) {
    vector<int> size(n + 1, 1), start(n + 1, 1), slot(n + 1, 2);
    for (int v = n; v >= 2; v--) size[parent[v]] += size[v];
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        start[v] = slot[p];
        slot[p] += size[v];
        slot[v] = start[v] + 1;
    }
    vector<int> tree(n + 2, 0), state(n + 1, 0), out;
    for (const auto& op : ops) {
        int t = op[0], v = op[1];
        if (t == 1) {
            state[v] ^= 1;
            int change = state[v] ? 1 : -1;  // viz: op
            for (int at = start[v]; at <= n; at += at & -at) tree[at] += change;
            for (int at = start[v] + size[v]; at <= n; at += at & -at) tree[at] -= change;
        } else {
            int total = 0;
            for (int at = start[v]; at > 0; at -= at & -at) total += tree[at];
            out.push_back(total);  // viz: ask
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0);
    for (int v = 2; v <= n; v++) cin >> parent[v];
    vector<array<int, 2>> ops(q);
    for (auto& op : ops) cin >> op[0] >> op[1];
    for (int x : openSwitches(n, parent, ops)) cout << x << '\n';
    return 0;
}
