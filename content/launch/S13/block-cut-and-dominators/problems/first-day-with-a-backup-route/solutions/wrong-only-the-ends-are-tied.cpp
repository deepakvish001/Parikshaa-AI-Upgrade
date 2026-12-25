#include <bits/stdc++.h>
using namespace std;

struct Forest {
    vector<int> up, jump, depth, root;

    Forest(int n, const vector<vector<int>>& near) : up(n + 1, 0), jump(n + 1, 0), depth(n + 1, 0), root(n + 1, 0) {
        for (int start = 1; start <= n; start++) {
            if (root[start]) continue;
            root[start] = up[start] = jump[start] = start;
            vector<int> order = {start};
            for (int i = 0; i < (int)order.size(); i++) {
                int v = order[i], j = jump[v];
                int far = depth[v] - depth[j] == depth[j] - depth[jump[j]] ? jump[j] : v;
                for (int x : near[v]) {
                    if (x == up[v]) continue;
                    up[x] = v;
                    jump[x] = far;
                    depth[x] = depth[v] + 1;
                    root[x] = start;
                    order.push_back(x);
                }
            }
        }
    }

    int climb(int a, int goal) const {
        while (depth[a] > goal) a = depth[jump[a]] >= goal ? jump[a] : up[a];
        return a;
    }

    int meet(int a, int b) const {
        int low = min(depth[a], depth[b]);
        a = climb(a, low);
        b = climb(b, low);
        while (a != b) {
            bool far = jump[a] != jump[b];
            a = far ? jump[a] : up[a];
            b = far ? jump[b] : up[b];
        }
        return a;
    }
};

// groups of forest tracks; the track from v to its parent is called v
struct Groups {
    vector<int> lead, size, top, first, joined;  // first merge; day it went below its lead

    Groups(const Forest& f, int never)
        : lead(f.up.size()), size(f.up.size(), 1), top(f.up), first(f.up.size(), never), joined(f.up.size(), never) {
        iota(lead.begin(), lead.end(), 0);
    }

    int merge(const Forest& f, int a, int b, int day) {
        if (size[a] < size[b]) swap(a, b);
        for (int x : {a, b})
            if (size[x] == 1) first[x] = day;
        lead[b] = a;
        joined[b] = day;
        size[a] += size[b];
        if (f.depth[top[b]] < f.depth[top[a]]) top[a] = top[b];
        return a;
    }
};

// Return the answers in the order of asks.
vector<int> firstBackupDays(int n, const vector<pair<int, int>>& tracks, const vector<pair<int, int>>& asks) {
    int m = (int)tracks.size(), never = m + 1;
    vector<int> boss(n + 1), extra;
    iota(boss.begin(), boss.end(), 0);
    vector<vector<int>> near(n + 1);
    for (int i = 0; i < m; i++) {
        auto [u, v] = tracks[i];
        int a = u, b = v;
        while (boss[a] != a) a = boss[a] = boss[boss[a]];
        while (boss[b] != b) b = boss[b] = boss[boss[b]];
        if (a == b) {
            extra.push_back(i);
            continue;
        }
        boss[a] = b;
        near[u].push_back(v);
        near[v].push_back(u);
    }
    Forest f(n, near);
    Groups g(f, never);
    for (int i : extra) {
        auto [u, v] = tracks[i];
        int goal = f.depth[f.meet(u, v)], whole = 0;
        for (int s : {u, v}) {
            while (f.depth[s] > goal) {
                int c = s;
                while (g.lead[c] != c) c = g.lead[c];
                s = g.top[c];
                bool edge = whole == 0 || f.depth[s] <= goal;
                if (edge && whole != c) whole = whole ? g.merge(f, whole, c, i + 1) : c;
            }
        }
    }
    vector<int> answer;
    for (auto [a, b] : asks) {
        if (f.root[a] != f.root[b]) {
            answer.push_back(-1);
            continue;
        }
        int p = f.meet(a, b);
        int x = a != p ? a : f.climb(b, f.depth[p] + 1);
        int y = b != p ? b : f.climb(a, f.depth[p] + 1);
        int day = x == y ? g.first[x] : 0;
        while (x != y && day < never) {
            if (g.joined[x] > g.joined[y]) swap(x, y);
            day = g.joined[x];
            x = g.lead[x];
        }
        answer.push_back(day < never ? day : -1);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> tracks(m), asks(q);
    for (auto& [a, b] : tracks) cin >> a >> b;
    for (auto& [a, b] : asks) cin >> a >> b;
    for (int day : firstBackupDays(n, tracks, asks)) cout << day << '\n';
    return 0;
}
