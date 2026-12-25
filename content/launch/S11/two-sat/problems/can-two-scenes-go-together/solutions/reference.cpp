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

struct Pair {
    int a;
    char x;
    int b;
    char y;
};

// notes and asks hold {a, x, b, y} with x and y 'I' or 'O'. Return a string of Y and N.
string whichWishesWork(int n, const vector<Pair>& notes, const vector<Pair>& asks) {
    vector<int> tail, head;
    for (const Pair& s : notes) {
        int p = 2 * s.a - 2 + (s.x == 'O'), r = 2 * s.b - 2 + (s.y == 'O');
        tail.push_back(p ^ 1);
        head.push_back(r);
        tail.push_back(r ^ 1);
        head.push_back(p);
    }
    vector<int> comp = components(2 * n, tail, head);
    for (int i = 0; i < n; i++)
        if (comp[2 * i] == comp[2 * i + 1]) return string(asks.size(), 'N');
    int parts = *max_element(comp.begin(), comp.end()) + 1;
    int words = (parts + 63) / 64;
    vector<vector<int>> after(parts);
    for (size_t e = 0; e < tail.size(); e++) after[comp[tail[e]]].push_back(comp[head[e]]);
    vector<unsigned long long> reach((size_t)parts * words, 0);
    for (int c = 0; c < parts; c++) {
        reach[(size_t)c * words + c / 64] |= 1ULL << (c % 64);
        for (int d : after[c])
            for (int w = 0; w < words; w++) reach[(size_t)c * words + w] |= reach[(size_t)d * words + w];
    }
    auto forces = [&](int u, int v) { return (reach[(size_t)comp[u] * words + comp[v] / 64] >> (comp[v] % 64)) & 1ULL; };
    string answers;
    for (const Pair& s : asks) {
        int p = 2 * s.a - 2 + (s.x == 'O'), r = 2 * s.b - 2 + (s.y == 'O');
        bool clash = forces(p, p ^ 1) || forces(r, r ^ 1) || forces(p, r ^ 1);  // viz: ask
        answers += clash ? 'N' : 'Y';
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<Pair> notes(m), asks(q);
    for (Pair& s : notes) cin >> s.a >> s.x >> s.b >> s.y;
    for (Pair& s : asks) cin >> s.a >> s.x >> s.b >> s.y;
    cout << whichWishesWork(n, notes, asks) << '\n';
    return 0;
}
