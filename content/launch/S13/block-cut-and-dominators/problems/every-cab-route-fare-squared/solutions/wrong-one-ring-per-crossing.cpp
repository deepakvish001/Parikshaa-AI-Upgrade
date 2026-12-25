#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

// count, sum of lengths and sum of squares of a group of routes
struct Group {
    long long c, s, q;
};

Group shifted(Group g, long long d) {
    d %= M;
    return {g.c, (g.s + d * g.c) % M, (g.q + 2 * d * g.s + d * d % M * g.c) % M};
}

Group plusOf(Group a, Group b) {
    return {(a.c + b.c) % M, (a.s + b.s) % M, (a.q + b.q) % M};
}

// sum of (x + y)^2 for every x in one group and every y in the other
long long glue(Group a, Group b) {
    return (a.q * b.c + 2 * a.s * b.s + a.c * b.q) % M;
}

// roads holds {u, v, w}. Return the sum modulo 998244353.
long long totalFare(int n, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto [u, v, w] : roads) {
        near[u].push_back({v, w});
        near[v].push_back({u, w});
    }
    vector<int> up(n + 1, 0), above(n + 1, 0), when(n + 1, 0), pos(n + 1, 0), order = {1}, stk = {1};
    when[1] = 1;
    while (!stk.empty()) {
        int v = stk.back();
        if (pos[v] == (int)near[v].size()) {
            stk.pop_back();
            continue;
        }
        auto [x, w] = near[v][pos[v]++];
        if (when[x]) continue;
        order.push_back(x);
        when[x] = (int)order.size();
        up[x] = v;
        above[x] = w;
        stk.push_back(x);
    }
    vector<Group> group(n + 1, Group{1, 0, 0});  // the routes going down
    vector<char> onRing(n + 1, 0);               // is the road to the parent on a ring?
    for (int x = 1; x <= n; x++)
        for (auto [v, w] : near[x])
            if (when[v] < when[x] && v != up[x])  // this road closes a ring with top v
                for (int y = x; y != v; y = up[y]) onRing[y] = 1;
    long long total = 0;
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        vector<Group> parts;
        for (auto [x, w] : near[v]) {
            if (when[x] < when[v] || up[x] == v) continue;
            long long len = w;  // a ring whose top is v and whose last crossing is x
            for (int y = x; y != v; y = up[y]) len += above[y];
            Group part = {0, 0, 0}, back = part, ahead = part;
            long long p = w;
            for (int y = x; y != v; y = up[y]) {
                Group one = shifted(group[y], p), two = shifted(group[y], len - p);
                total += glue(back, one) + glue(ahead, two);  // viz: ring
                back = plusOf(back, shifted(group[y], M - p));
                ahead = plusOf(ahead, one);
                part = plusOf(part, plusOf(one, two));
                p += above[y];
            }
            parts.push_back(part);
        }
        if (parts.size() > 1) parts.erase(parts.begin(), parts.end() - 1);
        for (auto [x, w] : near[v])
            if (up[x] == v && !onRing[x]) parts.push_back(shifted(group[x], w));
        for (Group part : parts) {
            total += glue(group[v], part);
            group[v] = plusOf(group[v], part);  // viz: join
        }
        total %= M;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    cout << totalFare(n, roads) << '\n';
    return 0;
}
