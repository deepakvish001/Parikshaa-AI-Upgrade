#include <bits/stdc++.h>
using namespace std;

// Component number of every node; a component is numbered after all the ones it reaches.
vector<int> components(int nodes, const vector<int>& tail, const vector<int>& head) {
    int m = tail.size();
    vector<int> start(nodes + 1, 0), to(m);
    for (int u : tail) start[u + 1]++;
    for (int u = 0; u < nodes; u++) start[u + 1] += start[u];
    vector<int> edge(start.begin(), start.end());
    for (int e = 0; e < m; e++) to[edge[tail[e]]++] = head[e];
    edge.assign(start.begin(), start.end());
    vector<int> seen(nodes, 0), low(nodes, 0), comp(nodes, -1), held, work;
    int timer = 0, parts = 0;
    for (int root = 0; root < nodes; root++) {
        if (seen[root]) continue;
        work.push_back(root);
        while (!work.empty()) {
            int u = work.back();
            if (!seen[u]) {
                seen[u] = low[u] = ++timer;
                held.push_back(u);
            }
            if (edge[u] < start[u + 1]) {
                int v = to[edge[u]++];
                if (!seen[v]) work.push_back(v);
                else if (comp[v] < 0) low[u] = std::min(low[u], seen[v]);
                continue;
            }
            work.pop_back();
            if (!work.empty()) low[work.back()] = std::min(low[work.back()], low[u]);
            if (low[u] == seen[u]) {
                int w;
                do {
                    w = held.back();
                    held.pop_back();
                    comp[w] = parts;
                } while (w != u);
                parts++;
            }
        }
    }
    return comp;
}

// rules holds {t, a, b, x, y} with lamps numbered from 1. Return the levels, or an empty list if there are none.
vector<int> lampLevels(int n, int K, const vector<array<int, 5>>& rules) {
    const int yes = -1, no = -2;
    vector<int> tail, head;
    bool broken = false;
    auto atLeast = [&](int i, int v) { return v <= 1 ? yes : v > K ? no : 2 * (i * (K - 1) + v - 2); };
    auto neg = [](int p) { return p < 0 ? -3 - p : p ^ 1; };
    auto either = [&](int p, int q) {
        if (p == yes || q == yes) return;
        if (p == no && q == no) {
            broken = true;
            return;
        }
        if (p == no) p = q;
        if (q == no) q = p;
        tail.push_back(p ^ 1);
        head.push_back(q);
        tail.push_back(q ^ 1);
        head.push_back(p);
    };
    for (int i = 0; i < n; i++)
        for (int v = 2; v < K; v++) either(neg(atLeast(i, v + 1)), atLeast(i, v));
    for (const auto& r : rules) {  // viz: rule
        int t = r[0], a = r[1] - 1, b = r[2] - 1, x = r[3], y = r[4];
        if (t == 4) {
            either(atLeast(a, x), neg(atLeast(b, y + 1)));
        } else {
            for (int v = 1; v <= K; v++) {
                if (t == 1) either(neg(atLeast(a, v)), neg(atLeast(b, x - v + 1)));
                else if (t == 2) either(atLeast(a, v + 1), atLeast(b, x - v));
                else either(neg(atLeast(a, v)), atLeast(b, v - x));
            }
        }
    }
    vector<int> comp = components(2 * n * (K - 1), tail, head);
    if (broken) return {};
    for (size_t v = 0; v < comp.size(); v += 2)
        if (comp[v] == comp[v + 1]) return {};
    vector<int> levels;
    for (int i = 0; i < n; i++) {
        int level = 1;
        for (int v = 2; v <= K; v++) level += comp[atLeast(i, v)] < comp[atLeast(i, v) + 1];
        levels.push_back(level);  // viz: read
    }
    return levels;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, K, m;
    cin >> n >> K >> m;
    vector<array<int, 5>> rules(m);
    for (auto& r : rules)
        for (int& v : r) cin >> v;
    vector<int> levels = lampLevels(n, K, rules);
    if (levels.empty()) cout << "NO";
    for (size_t i = 0; i < levels.size(); i++) cout << (i ? " " : "") << levels[i];
    cout << '\n';
    return 0;
}
