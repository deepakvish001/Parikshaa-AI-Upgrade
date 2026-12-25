#include <bits/stdc++.h>
using namespace std;

struct Op {
    int type, u, v, x;  // for type 2 the chamber is u
};

struct Fenwick {
    vector<long long> t;
    Fenwick(int n) : t(n + 2, 0) {}
    void push(int i, long long d) {
        for (; i < (int)t.size(); i += i & -i) t[i] += d;
    }
    void add(int left, int right, long long x) {
        push(left, x);
        push(right + 1, -x);
    }
    long long at(int i) const {
        long long total = 0;
        for (; i > 0; i &= i - 1) total += t[i];
        return total;
    }
};

// parent[i] is p_i for i >= 2. Return the answers of the type 2 operations.
vector<long long> feltHeat(int n, const vector<int>& parent, const vector<Op>& ops) {
    vector<int> size(n + 1, 1), heavy(n + 1, 0), depth(n + 1, 0), head(n + 1, 0), pos(n + 1, 0);
    for (int i = n; i > 1; i--) {
        int p = parent[i];
        size[p] += size[i];
        if (!heavy[p] || size[i] > size[heavy[p]]) heavy[p] = i;
    }
    int used = 0;
    for (int i = 1; i <= n; i++) {
        if (i > 1) {
            depth[i] = depth[parent[i]] + 1;
            if (heavy[parent[i]] == i) continue;
        }
        for (int v = i; v; v = heavy[v]) {
            head[v] = i;
            pos[v] = ++used;
        }
    }
    Fenwick tree(n);
    vector<long long> light(n + 1, 0), answers;
    for (const Op& op : ops) {
        if (op.type == 1) {
            int u = op.u, v = op.v;
            while (head[u] != head[v]) {
                if (depth[head[u]] < depth[head[v]]) swap(u, v);
                int top = head[u];
                tree.add(pos[top], pos[u], op.x);
                light[parent[top]] += op.x;  // viz: climb
                u = parent[top];
            }
            if (pos[u] > pos[v]) swap(u, v);
            tree.add(pos[u], pos[v], op.x);  // viz: last
            if (u == head[u] && u > 1) light[parent[u]] += op.x;
        } else {
            int w = op.u;
            long long total = tree.at(pos[w]) + light[w];
            if (w > 1) total += tree.at(pos[parent[w]]);
            if (heavy[w]) total += tree.at(pos[heavy[w]]);
            answers.push_back(total);  // viz: feel
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<Op> ops(q);
    for (Op& op : ops) {
        cin >> op.type >> op.u;
        op.v = op.x = 0;
        if (op.type == 1) cin >> op.v >> op.x;
    }
    for (long long a : feltHeat(n, parent, ops)) cout << a << '\n';
    return 0;
}
