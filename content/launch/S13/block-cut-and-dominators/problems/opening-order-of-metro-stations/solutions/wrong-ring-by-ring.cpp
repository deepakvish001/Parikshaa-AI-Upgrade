#include <bits/stdc++.h>
using namespace std;

struct Walk {
    vector<int> order, up, tin, low;
};

// depth-first walk without recursion
Walk walk(int n, const vector<pair<int, int>>& links, int root) {
    vector<vector<int>> near(n + 1);
    for (auto [a, b] : links) {
        near[a].push_back(b);
        near[b].push_back(a);
    }
    Walk r;
    r.up.assign(n + 1, 0);
    r.tin.assign(n + 1, 0);
    vector<int> pos(n + 1, 0), stk = {root};
    r.order.push_back(root);
    r.tin[root] = 1;
    while (!stk.empty()) {
        int v = stk.back();
        if (pos[v] == (int)near[v].size()) {
            stk.pop_back();
            continue;
        }
        int x = near[v][pos[v]++];
        if (r.tin[x]) continue;
        r.order.push_back(x);
        r.tin[x] = (int)r.order.size();
        r.up[x] = v;
        stk.push_back(x);
    }
    r.low = r.tin;
    for (int i = (int)r.order.size() - 1; i >= 0; i--) {
        int v = r.order[i];
        for (int x : near[v]) r.low[v] = min(r.low[v], r.tin[x]);
        if (r.up[v]) r.low[r.up[v]] = min(r.low[r.up[v]], r.low[v]);
    }
    return r;
}

// links holds the tracks. Return the order, or an empty vector if there is none.
vector<int> openingOrder(int n, int s, int t, const vector<pair<int, int>>& links) {
    vector<pair<int, int>> more = {{s, t}};  // one extra track, taken first
    more.insert(more.end(), links.begin(), links.end());
    Walk r = walk(n, more, s);
    vector<int> after(n + 1, 0), before(n + 1, 0), early(n + 1, 0);
    after[0] = s;
    after[s] = t;
    before[t] = s;
    early[s] = 1;
    for (int i = 1; i < n; i++) {
        int v = r.order[i], p = r.up[v];
        if (v == t) continue;
        bool goesBefore = early[r.order[r.low[v] - 1]];
        int left = goesBefore ? before[p] : p;
        int right = after[left];
        after[left] = v;
        before[v] = left;
        after[v] = right;
        before[right] = v;
        early[p] = !goesBefore;  // viz: put
    }
    vector<int> route, day(n + 1, 0), hasEarlier(n + 1, 0), hasLater(n + 1, 0);
    for (int v = after[0]; v; v = after[v]) {
        route.push_back(v);
        day[v] = (int)route.size();
    }
    vector<vector<int>> near(n + 1);
    for (auto [a, b] : links) {
        near[a].push_back(b);
        near[b].push_back(a);
    }
    route = {s};
    fill(day.begin(), day.end(), 0);
    day[s] = 1;
    for (int i = 0; i < (int)route.size(); i++)
        for (int x : near[route[i]])
            if (x != t && !day[x]) {
                route.push_back(x);
                day[x] = (int)route.size();
            }
    if ((int)route.size() < n - 1) return {};
    route.push_back(t);
    day[t] = n;
    for (auto [a, b] : links) {
        if (day[a] > day[b]) swap(a, b);
        hasLater[a] = 1;
        hasEarlier[b] = 1;
    }
    for (int v : route)
        if ((v != s && !hasEarlier[v]) || (v != t && !hasLater[v])) return {};
    return route;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s, t;
    cin >> n >> m >> s >> t;
    vector<pair<int, int>> links(m);
    for (auto& [a, b] : links) cin >> a >> b;
    vector<int> route = openingOrder(n, s, t, links);
    if (route.empty()) route = {-1};
    for (int i = 0; i < (int)route.size(); i++) cout << (i ? " " : "") << route[i];
    cout << '\n';
    return 0;
}
