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

// choices[i] = {u, v} of actor i + 1; clashes holds {c, d}. Return the pagdi of every actor, or an empty list.
vector<int> pickPagdis(int n, int k, const vector<array<int, 2>>& choices, const vector<array<int, 2>>& clashes) {
    vector<int> tail, head, last(k + 1, -1);
    auto implies = [&](int p, int q) {
        tail.push_back(p);
        head.push_back(q);
        tail.push_back(q ^ 1);
        head.push_back(p ^ 1);
    };
    int fresh = n;
    for (int i = 0; i < n; i++) {
        for (int side = 0; side < 2; side++) {
            int take = 2 * i + side, c = choices[i][side], seen = 2 * fresh++;
            implies(take, seen);
            if (last[c] >= 0) {
                implies(last[c], seen);
                implies(last[c], take ^ 1);
            }
            last[c] = seen;  // viz: chain
        }
    }
    for (const auto& s : clashes)
        if (last[s[0]] >= 0 && last[s[1]] >= 0) implies(last[s[0]], last[s[1]] ^ 1);
    vector<int> comp = components(2 * fresh, tail, head);
    for (int v = 0; v < fresh; v++)
        if (comp[2 * v] == comp[2 * v + 1]) return {};
    vector<int> picked(n);
    for (int i = 0; i < n; i++) picked[i] = comp[2 * i] < comp[2 * i + 1] ? choices[i][0] : choices[i][1];
    return picked;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, r;
    cin >> n >> k >> r;
    vector<array<int, 2>> choices(n), clashes(r);
    for (auto& c : choices) cin >> c[0] >> c[1];
    for (auto& c : clashes) cin >> c[0] >> c[1];
    vector<int> picked = pickPagdis(n, k, choices, clashes);
    if (picked.empty()) cout << "NO";
    for (size_t i = 0; i < picked.size(); i++) cout << (i ? " " : "") << picked[i];
    cout << '\n';
    return 0;
}
