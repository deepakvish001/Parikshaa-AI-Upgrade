#include <bits/stdc++.h>
using namespace std;

int caves;
vector<int> up, heavy, top, pos, stop;  // of a cave: where it was dug from, the next cave of its chain, the head of its chain, its place; of a head: the last place of its chain
vector<int> share;  // Fenwick tree: a cave and what its open side lines bring to it
vector<int> cuts;  // Fenwick tree: the places where blocked and open tunnels change; the tunnel above a cave has the place of the cave
vector<int> given;  // of a head: what its line brings to the cave above it

void add(vector<int>& tree, int i, int s) {
    for (; i <= caves + 1; i += i & -i) tree[i] += s;
}

int sum(const vector<int>& tree, int i) {
    int s = 0;
    for (; i > 0; i &= i - 1) s += tree[i];
    return s;
}

// The place of cut number k. An odd cut begins blocked tunnels, an even one open tunnels.
int cutPlace(int k) {
    int i = 0;
    for (int step = 1 << 16; step > 0; step >>= 1) {
        if (i + step <= caves + 1 && cuts[i + step] < k) {
            i += step;
            k -= cuts[i];
        }
    }
    return i + 1;
}

// The miners of the open piece of the chain of h that begins at place i.
int piece(int i, int h) {
    int k = sum(cuts, i + 1);
    int j = k % 2 == 1 ? i : min(cutPlace(k + 1) - 1, stop[h]);
    return sum(share, j) - sum(share, i - 1);
}

bool refresh(int h) {
    int now = sum(cuts, pos[h]) % 2 == 1 ? 0 : piece(pos[h], h);
    int change = now - given[h];
    if (change == 0) return false;
    given[h] = now;
    add(share, pos[up[h]], change);
    return true;
}

// The tunnels at the places i..j become blocked (rock = 1) or open (rock = 0).
void paint(int i, int j, int rock) {
    int before = sum(cuts, i - 1), after = sum(cuts, j + 1);
    for (int k = before; k < after; k++) add(cuts, cutPlace(before + 1), -1);
    if (before % 2 != rock) add(cuts, i, 1);
    if (after % 2 != rock) add(cuts, j + 1, 1);
}

void route(int u, int v, int rock) {
    while (top[u] != top[v]) {
        if (top[u] < top[v]) swap(u, v);
        int h = top[u];
        paint(pos[h], pos[u], rock);
        refresh(h);
        u = up[h];
    }
    int i = min(pos[u], pos[v]), j = max(pos[u], pos[v]);
    if (i < j) paint(i + 1, j, rock);
    int h = top[u];
    while (h != 1 && refresh(h)) h = top[up[h]];
}

int reach(int x) {
    while (true) {
        int h = top[x], k = sum(cuts, pos[x]);
        if (k % 2 == 1) return piece(pos[x], h);
        int i = cutPlace(k) - 1;  // the last blocked tunnel above x in this order
        if (i >= pos[h]) return piece(i, h);
        x = up[h];
    }
}

// p[i] is the cave from which cave i was dug. ops[i] is {1, u, v}, {2, u, v} or {3, v, 0}.
// Return the answers in order.
vector<int> minersTogether(int n, const vector<int>& p, const vector<array<int, 3>>& ops) {
    caves = n;
    up = p;
    heavy.assign(n + 1, 0);
    top.assign(n + 1, 0);
    pos.assign(n + 1, 0);
    stop.assign(n + 1, 0);
    share.assign(n + 2, 0);
    cuts.assign(n + 2, 0);
    given.assign(n + 1, 1);
    given[0] = 0;
    for (int v = n; v > 1; v--) given[p[v]] += given[v];
    for (int v = 2; v <= n; v++) {
        if (heavy[p[v]] == 0 || given[v] > given[heavy[p[v]]]) heavy[p[v]] = v;
    }
    int places = 0;
    for (int h = 1; h <= n; h++) {
        if (top[h] != 0) continue;
        for (int v = h; v != 0; v = heavy[v]) {
            top[v] = h;
            pos[v] = ++places;
            add(share, places, given[v] - given[heavy[v]]);
        }
        stop[h] = places;
    }
    add(cuts, 1, 1);
    add(cuts, 2, 1);
    add(cuts, n + 1, 1);
    vector<int> answers;
    for (const auto& op : ops) {
        if (op[0] == 1) {
            route(op[1], op[2], 1);  // viz: fall
        } else if (op[0] == 2) {
            route(op[1], op[2], 0);  // viz: clear
        } else {
            answers.push_back(reach(op[1]));  // viz: meet
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> p(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> p[i];
    vector<array<int, 3>> ops(q, array<int, 3>{});
    for (auto& op : ops) {
        cin >> op[0] >> op[1];
        if (op[0] != 3) cin >> op[2];
    }
    for (int x : minersTogether(n, p, ops)) cout << x << '\n';
    return 0;
}
