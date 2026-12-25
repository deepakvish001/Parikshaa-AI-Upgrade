#include <bits/stdc++.h>
using namespace std;

struct Rule { int i, s, j, t; };

static vector<vector<int>> after;
static vector<int> value, numberOf, lowOf, groupOf, stk;
static int ticks, groups;

static bool allowed(int v, int low, int high) {
    return value[v] >= low && value[v] <= high;
}

static void visit(int v, int low, int high) {
    numberOf[v] = lowOf[v] = ++ticks;
    stk.push_back(v);
    auto step = [&](int u) {
        if (!numberOf[u]) {
            visit(u, low, high);
            lowOf[v] = min(lowOf[v], lowOf[u]);
        } else if (!groupOf[u]) {
            lowOf[v] = min(lowOf[v], numberOf[u]);
        }
    };
    for (int u : after[v]) step(u);
    if (!allowed(v, low, high)) step(v ^ 1);
    if (lowOf[v] == numberOf[v]) {
        groups++;
        int u;
        do {
            u = stk.back();
            stk.pop_back();
            groupOf[u] = groups;
        } while (u != v);
    }
}

static bool works(int low, int high) {
    int size = value.size();
    for (int v = 0; v < size; v += 2)
        if (!allowed(v, low, high) && !allowed(v + 1, low, high)) return false;
    numberOf.assign(size, 0);
    lowOf.assign(size, 0);
    groupOf.assign(size, 0);
    ticks = groups = 0;
    for (int v = 0; v < size; v++)
        if (!numberOf[v]) visit(v, low, high);
    for (int v = 0; v < size; v += 2)
        if (groupOf[v] == groupOf[v + 1]) return false;
    return true;
}

// Rules use bells from 1 and recipes 1 or 2. Return the smallest spread or -1.
int narrowestSet(const vector<int>& x, const vector<int>& y, const vector<Rule>& rules) {
    int n = x.size(), size = 2 * n;
    value.assign(size, 0);
    for (int i = 0; i < n; i++) value[2 * i] = x[i], value[2 * i + 1] = y[i];
    after.assign(size, {});
    for (const Rule& r : rules) {
        int a = 2 * (r.i - 1) + r.s - 1, b = 2 * (r.j - 1) + r.t - 1;
        after[a].push_back(b ^ 1);
        after[b].push_back(a ^ 1);
    }
    vector<int> pitches = value;
    sort(pitches.begin(), pitches.end());
    pitches.erase(unique(pitches.begin(), pitches.end()), pitches.end());
    int total = pitches.size(), best = -1, high = 0;
    for (int low = 0; low < total; low++) {
        high = max(high, low);
        while (high < total && !works(pitches[low], pitches[high]))
            high++;  // viz: grow
        if (high == total) break;
        int spread = pitches[high] - pitches[low];
        if (best < 0 || spread < best) best = spread;  // viz: keep
    }
    return best;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    vector<Rule> rules(m);
    for (auto& r : rules) cin >> r.i >> r.s >> r.j >> r.t;
    cout << narrowestSet(x, y, rules) << '\n';
    return 0;
}
