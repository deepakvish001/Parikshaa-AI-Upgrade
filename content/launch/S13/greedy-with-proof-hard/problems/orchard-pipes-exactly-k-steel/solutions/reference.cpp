#include <bits/stdc++.h>
using namespace std;

struct Pipe {
    int u, v, c, s;
};

struct Forest {
    vector<int> up;           // the next plot on the way to the root, 0 for a root
    vector<long long> price;  // the price of the pipe to it, -1 for steel

    explicit Forest(int n) : up(n + 1, 0), price(n + 1, 0) {}

    void makeRoot(int v) {
        int before = 0;
        long long cost = 0;
        while (v) {
            int after = up[v];
            up[v] = before;
            swap(price[v], cost);
            before = v;
            v = after;
        }
    }
};

// The pipes of one kind that Kruskal's rule keeps, cheap to dear.
vector<Pipe> useful(int n, const vector<Pipe>& pipes, int kind) {
    vector<Pipe> all, kept;
    for (const Pipe& p : pipes) if (p.s == kind) all.push_back(p);
    sort(all.begin(), all.end(), [](const Pipe& x, const Pipe& y) { return x.c < y.c; });
    vector<int> group(n + 1);
    iota(group.begin(), group.end(), 0);
    auto top = [&](int x) {
        while (group[x] != x) x = group[x] = group[group[x]];
        return x;
    };
    for (const Pipe& p : all) {
        int a = top(p.u), b = top(p.v);
        if (a == b) continue;
        group[a] = b;
        kept.push_back(p);
    }
    return kept;
}

// Plots are 1-based, s = 1 is steel. Return the n answers.
vector<long long> leastCosts(int n, const vector<Pipe>& pipes) {
    const long long MISSING = 1000000000000LL;  // the price of a plastic pipe that does not exist
    Forest forest(n);
    vector<Pipe> plastic = useful(n, pipes, 0);
    long long total = MISSING * (n - 1 - (int)plastic.size());
    for (const Pipe& p : plastic) {
        forest.makeRoot(p.u);
        forest.up[p.u] = p.v;
        forest.price[p.u] = p.c;
        total += p.c;
    }
    vector<long long> changes;
    for (const Pipe& p : useful(n, pipes, 1)) {
        forest.makeRoot(p.u);
        int x = p.v, worst = p.v;
        while (forest.up[x]) {
            if (forest.price[x] > forest.price[worst]) worst = x;
            x = forest.up[x];
        }
        long long saved = MISSING;
        if (x == p.u) {
            saved = forest.price[worst];
            forest.up[worst] = 0;
            forest.price[worst] = 0;
        }
        forest.makeRoot(p.v);
        forest.up[p.v] = p.u;
        forest.price[p.v] = -1;
        changes.push_back(p.c - saved);  // viz: steel
    }
    sort(changes.begin(), changes.end());
    vector<long long> answers(n, -1);
    for (size_t k = 0; k <= changes.size(); k++) {
        if (k) total += changes[k - 1];
        if (total < MISSING / 2) answers[k] = total;
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<Pipe> pipes(m);
    for (Pipe& p : pipes) cin >> p.u >> p.v >> p.c >> p.s;
    vector<long long> answers = leastCosts(n, pipes);
    for (int k = 0; k < n; k++) cout << answers[k] << (k + 1 < n ? ' ' : '\n');
    return 0;
}
