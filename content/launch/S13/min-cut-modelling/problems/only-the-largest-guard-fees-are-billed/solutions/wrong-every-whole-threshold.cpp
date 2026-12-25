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

struct Road {
    int u, v;
    long long c, p;
};

// Return the smallest total.
long long cheapestNight(int n, int k, const vector<Road>& roads) {
    Flow flow(n + 1);
    vector<long long> marks{0};
    for (const Road& r : roads) {
        flow.add(r.u, r.v, r.c, 0);
        marks.push_back(r.p);
    }
    sort(marks.rbegin(), marks.rend());
    marks.erase(unique(marks.begin(), marks.end()), marks.end());
    long long last = marks[0], sent = 0, best = LLONG_MAX;
    for (long long x = last; x >= 0; x--) {
        for (size_t i = 0; i < roads.size(); i++) {
            if (roads[i].p > x) flow.cap[2 * i] += last - x;
        }
        last = x;
        sent += flow.run(1, n);
        long long total = k * x + sent;
        best = min(best, total);  // viz: mark
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<Road> roads(m);
    for (Road& r : roads) cin >> r.u >> r.v >> r.c >> r.p;
    cout << cheapestNight(n, k, roads) << '\n';
    return 0;
}
