#include <bits/stdc++.h>
using namespace std;

struct Flow {
    vector<int> first, nxt, to;
    vector<long long> cap;
    Flow(int n) : first(n, -1) {}
    void half(int u, int v, long long c) {
        to.push_back(v);
        cap.push_back(c);
        nxt.push_back(first[u]);
        first[u] = (int)to.size() - 1;
    }
    void add(int u, int v, long long c, long long back) {
        half(u, v, c);
        half(v, u, back);
    }
    long long run(int s, int t) {
        long long total = 0;
        int n = first.size();
        vector<int> path;
        while (true) {
            vector<int> level(n, -1), line{s};
            level[s] = 0;
            for (size_t i = 0; i < line.size() && level[t] < 0; i++) {
                int u = line[i];
                for (int e = first[u]; e != -1; e = nxt[e]) {
                    if (cap[e] > 0 && level[to[e]] < 0) {
                        level[to[e]] = level[u] + 1;
                        line.push_back(to[e]);
                    }
                }
            }
            if (level[t] < 0) return total;
            vector<int> at = first;
            path.clear();
            int u = s;
            while (true) {
                if (u == t) {
                    long long push = LLONG_MAX;
                    for (int e : path) push = min(push, cap[e]);
                    total += push;
                    int cut = 0;
                    for (int i = (int)path.size() - 1; i >= 0; i--) {
                        cap[path[i]] -= push;
                        cap[path[i] ^ 1] += push;
                        if (cap[path[i]] == 0) cut = i;
                    }
                    u = to[path[cut] ^ 1];
                    path.resize(cut);
                    continue;
                }
                int e = at[u];
                while (e != -1 && !(cap[e] > 0 && level[to[e]] == level[u] + 1)) e = nxt[e];
                at[u] = e;
                if (e != -1) {
                    path.push_back(e);
                    u = to[e];
                } else if (path.empty()) {
                    break;
                } else {
                    level[u] = -1;
                    u = to[path.back() ^ 1];
                    path.pop_back();
                }
            }
        }
    }
};

struct Corridor {
    vector<int> signals;
    vector<long long> price;
};

// timer[1..n], smart[1..n]. Return the smallest total.
long long cheapestSetup(int n, const vector<long long>& timer, const vector<long long>& smart, const vector<Corridor>& corridors) {
    struct Bend {
        const vector<int>* signals;
        long long j, w;
    };
    vector<long long> own = smart;
    vector<Bend> bends;
    long long base = 0;
    for (const Corridor& c : corridors) {
        int z = c.signals.size();
        base += c.price[0];
        long long slope = c.price[z] - c.price[z - 1];
        for (int v : c.signals) own[v] += slope;
        for (int j = 1; j < z; j++) {
            long long w = 2 * c.price[j] - c.price[j - 1] - c.price[j + 1];
            if (w > 0) {
                bends.push_back({&c.signals, j, w});  // viz: bend
            }
        }
    }
    int s = 0, t = n + 1;
    Flow flow(n + 2 + bends.size());
    for (int v = 1; v <= n; v++) {
        long long low = min(timer[v], own[v]);
        base += low;
        if (timer[v] > low) flow.add(s, v, timer[v] - low, 0);
        else if (own[v] > low) flow.add(v, t, own[v] - low, 0);
    }
    for (size_t i = 0; i < bends.size(); i++) {
        int helper = n + 2 + i;
        flow.add(helper, t, bends[i].w * ((long long)bends[i].signals->size() - bends[i].j), 0);
        for (int v : *bends[i].signals) flow.add(v, helper, bends[i].w, 0);
    }
    return base + flow.run(s, t);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> timer(n + 1), smart(n + 1);
    for (int i = 1; i <= n; i++) cin >> timer[i];
    for (int i = 1; i <= n; i++) cin >> smart[i];
    vector<Corridor> corridors(q);
    for (Corridor& c : corridors) {
        int z;
        cin >> z;
        c.signals.resize(z);
        c.price.resize(z + 1);
        for (int& v : c.signals) cin >> v;
        for (long long& p : c.price) cin >> p;
    }
    cout << cheapestSetup(n, timer, smart, corridors) << '\n';
    return 0;
}
