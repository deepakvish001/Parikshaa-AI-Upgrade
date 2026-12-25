#include <bits/stdc++.h>
using namespace std;

struct Link { int u, v, c; };
struct Event { int lo, hi, sign; };
// books[i] for library i = 1..n. Return the number of pairs.
long long exchangePairs(int n, const vector<int>& books, vector<Link> links) {
    const int top = 100000;
    vector<int> root(n + 1), size(n + 1, 1), tail(n + 1), nxt(n + 1, 0);
    for (int i = 1; i <= n; i++) root[i] = tail[i] = i;
    auto find = [&](int x) {
        while (root[x] != x) { root[x] = root[root[x]]; x = root[x]; }
        return x;
    };
    sort(links.begin(), links.end(), [](const Link& p, const Link& q) { return p.c < q.c; });
    struct Join { int a, sizeA, b, sizeB, c; };
    vector<Join> joins;
    for (const Link& e : links) {
        int a = find(e.u), b = find(e.v);
        if (size[a] < size[b]) swap(a, b);
        joins.push_back({a, size[a], b, size[b], e.c});  // viz: join
        nxt[tail[a]] = b;
        tail[a] = tail[b];
        root[b] = a;
        size[a] += size[b];
    }
    // one list now holds every library, and each group was a block of it
    vector<int> order, pos(n + 1);
    for (int x = find(1); x; x = nxt[x]) {
        pos[x] = order.size();
        order.push_back(x);
    }
    vector<vector<Event>> events(n + 1);
    for (const Join& j : joins) {
        int from = pos[j.a], to = from + j.sizeA;
        for (int k = pos[j.b]; k < pos[j.b] + j.sizeB; k++) {
            int lo = max(1, books[order[k]] - j.c), hi = min(top, books[order[k]] + j.c);
            events[to].push_back({lo, hi, 1});
            events[from].push_back({lo, hi, -1});
        }
    }
    vector<int> tree(top + 1, 0);
    auto below = [&](int v) {
        int s = 0;
        for (; v > 0; v &= v - 1) s += tree[v];
        return s;
    };
    long long total = 0;
    for (int length = 0; length <= n; length++) {
        if (length > 0)
            for (int v = books[order[length - 1]]; v <= top; v += v & -v) tree[v]++;
        for (const Event& ev : events[length])
            total += ev.sign * (below(ev.hi) - below(ev.lo - 1));  // viz: pair
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> books(n + 1);
    for (int i = 1; i <= n; i++) cin >> books[i];
    vector<Link> links(n - 1);
    for (auto& e : links) cin >> e.u >> e.v >> e.c;
    cout << exchangePairs(n, books, links) << '\n';
    return 0;
}
