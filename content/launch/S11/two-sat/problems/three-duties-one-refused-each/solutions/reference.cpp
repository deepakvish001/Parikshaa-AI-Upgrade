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

// rules holds {a, b, k} with people numbered from 1. Return the duties, or "" if there is no plan.
string dutyPlan(int n, const string& blocked, const vector<array<int, 3>>& rules) {
    auto allowed = [](char c) { return c == 'L' ? string("SC") : c == 'S' ? string("LC") : string("LS"); };
    vector<string> mine;
    for (char c : blocked) mine.push_back(allowed(c));
    vector<int> tail, head;
    auto implies = [&](int u, int v) {
        tail.push_back(u);
        head.push_back(v);
    };
    for (const auto& r : rules) {  // viz: rule
        int a = r[0] - 1, b = r[1] - 1;
        for (char duty : string("LSC")) {
            int x = mine[a][0] == duty ? 2 * a : mine[a][1] == duty ? 2 * a + 1 : -1;
            int y = mine[b][0] == duty ? 2 * b : mine[b][1] == duty ? 2 * b + 1 : -1;
            if (r[2] == 1) {
                int pairs[2][2] = {{x, y}, {y, x}};
                for (auto& pq : pairs) {
                    int p = pq[0], q = pq[1];
                    if (p >= 0 && q >= 0) {
                        implies(p, q);
                        implies(q ^ 1, p ^ 1);
                    } else if (p >= 0) {
                        implies(p, p ^ 1);
                    }
                }
            } else if (x >= 0 && y >= 0) {
                implies(x, y ^ 1);
                implies(y, x ^ 1);
            }
        }
    }
    vector<int> comp = components(2 * n, tail, head);
    string plan;
    for (int i = 0; i < n; i++) {
        if (comp[2 * i] == comp[2 * i + 1]) return "";
        plan += comp[2 * i] < comp[2 * i + 1] ? mine[i][0] : mine[i][1];  // viz: pick
    }
    return plan;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    string blocked;
    cin >> blocked;
    vector<array<int, 3>> rules(m);
    for (auto& r : rules) cin >> r[0] >> r[1] >> r[2];
    string plan = dutyPlan(n, blocked, rules);
    cout << (plan.empty() ? "NO" : plan) << '\n';
    return 0;
}
