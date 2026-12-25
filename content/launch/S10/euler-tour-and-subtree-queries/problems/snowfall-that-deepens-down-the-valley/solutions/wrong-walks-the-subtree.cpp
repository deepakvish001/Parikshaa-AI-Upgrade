#include <bits/stdc++.h>
using namespace std;

// parent[v] for v = 2..n; an event is {type, v, x, k} (x and k are 0 for type 2). Return the type 2 totals.
vector<long long> snowTotals(int n, const vector<int>& parent, const vector<array<int, 4>>& events) {
    vector<vector<int>> kids(n + 1);
    for (int v = 2; v <= n; v++) kids[parent[v]].push_back(v);
    vector<int> order, st{1}, tin(n + 1), sz(n + 1, 1);
    vector<long long> deep(n + 1, 0), below(n + 1, 0);
    while (!st.empty()) {
        int v = st.back();
        st.pop_back();
        order.push_back(v);
        tin[v] = order.size();
        if (v > 1) deep[v] = deep[parent[v]] + 1;
        below[v] = deep[v];
        for (int c : kids[v]) st.push_back(c);
    }
    for (int i = n - 1; i > 0; i--) {
        sz[parent[order[i]]] += sz[order[i]];
        below[parent[order[i]]] += below[order[i]];
    }
    vector<long long> flat(n + 2, 0), slope(n + 2, 0), own(n + 2, 0), answers;
    auto add = [&](vector<long long>& tree, int i, long long value) {
        for (; i <= n; i += i & -i) tree[i] += value;
    };
    auto total = [&](const vector<long long>& tree, int i) {
        long long result = 0;
        for (; i > 0; i &= i - 1) result += tree[i];
        return result;
    };
    vector<long long> here(n + 1, 0), grow(n + 1, 0);
    for (const auto& [kind, v, x, k] : events) {
        if (kind == 1) {
            here[v] += x;
            grow[v] += k;
        } else {
            long long amount = 0, rate = 0, sum = 0;
            vector<int> up;
            for (int u = v; u != 0; u = parent[u]) up.push_back(u);
            for (int i = (int)up.size() - 1; i > 0; i--) {
                rate += grow[up[i]];
                amount += here[up[i]] + rate;
            }
            vector<array<long long, 3>> todo{{v, amount, rate}};
            while (!todo.empty()) {
                auto [u, a, r] = todo.back();
                todo.pop_back();
                a += here[u];
                r += grow[u];
                sum += a;
                for (int c : kids[u]) todo.push_back({c, a + r, r});
            }
            answers.push_back(sum);
        }
    }
    for (const auto& [kind, v, x, k] : vector<array<int, 4>>()) {
        int first = tin[v], after = tin[v] + sz[v];
        if (kind == 1) {
            long long base = x - k * deep[v];
            add(flat, first, base);  // viz: snow
            add(flat, after, -base);
            add(slope, first, k);
            add(slope, after, -k);
            add(own, first, (long long)sz[v] * x + k * (below[v] - deep[v] * sz[v]));
        } else {
            long long above = sz[v] * total(flat, first) + below[v] * total(slope, first);
            long long under = total(own, after - 1) - total(own, first);
            answers.push_back(above + under);  // viz: ask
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
    for (int v = 2; v <= n; v++) cin >> parent[v];
    vector<array<int, 4>> events(q);
    for (auto& e : events) {
        e = {0, 0, 0, 0};
        cin >> e[0] >> e[1];
        if (e[0] == 1) cin >> e[2] >> e[3];
    }
    for (long long a : snowTotals(n, parent, events)) cout << a << '\n';
}
