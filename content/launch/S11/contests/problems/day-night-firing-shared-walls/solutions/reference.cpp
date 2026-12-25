#include <bits/stdc++.h>
using namespace std;

struct Net {
    struct Arc { int to; long long cap; };
    vector<Arc> arcs;
    vector<vector<int>> head;
    vector<int> level;
    vector<size_t> start;
    int sink = 0;

    Net(int n) : head(n), level(n), start(n) {}

    void link(int u, int v, long long forward, long long backward) {
        head[u].push_back(arcs.size());
        arcs.push_back({v, forward});
        head[v].push_back(arcs.size());
        arcs.push_back({u, backward});
    }

    long long push(int u, long long most) {
        if (u == sink) return most;
        for (size_t& i = start[u]; i < head[u].size(); i++) {
            int e = head[u][i];
            int v = arcs[e].to;
            if (arcs[e].cap > 0 && level[v] == level[u] + 1) {
                long long got = push(v, min(most, arcs[e].cap));
                if (got > 0) {
                    arcs[e].cap -= got;
                    arcs[e ^ 1].cap += got;
                    return got;
                }
            }
        }
        level[u] = -1;
        return 0;
    }

    long long flow(int source, int to) {
        sink = to;
        long long total = 0;
        while (true) {
            fill(level.begin(), level.end(), -1);
            level[source] = 0;
            vector<int> queue = {source};
            for (size_t h = 0; h < queue.size(); h++) {
                int u = queue[h];
                for (int e : head[u]) {
                    if (arcs[e].cap > 0 && level[arcs[e].to] < 0) {
                        level[arcs[e].to] = level[u] + 1;
                        queue.push_back(arcs[e].to);
                    }
                }
            }
            if (level[sink] < 0) return total;  // viz: round
            fill(start.begin(), start.end(), 0);
            while (long long got = push(source, LLONG_MAX)) {
                total += got;  // viz: push
            }
        }
    }
};

// Every table is flat, row by row: day and night have R*C numbers, right R*(C-1), down (R-1)*C, corner (R-1)*(C-1).
long long cheapestPlan(int R, int C, const vector<int>& day, const vector<int>& night, const vector<int>& right, const vector<int>& down, const vector<int>& corner) {
    Net net(R * C + 2);
    int source = R * C, sink = R * C + 1;
    long long base = 0;
    for (int i = 0; i < R; i++) {
        for (int j = 0; j < C; j++) {
            int v = i * C + j;
            long long zero = day[v], one = night[v];
            if ((i + j) % 2) swap(zero, one);
            long long low = min(zero, one);
            base += low;
            if (one > low) net.link(source, v, one - low, 0);
            if (zero > low) net.link(v, sink, zero - low, 0);
            if (j + 1 < C) net.link(v, v + 1, right[i * (C - 1) + j], right[i * (C - 1) + j]);
            if (i + 1 < R) net.link(v, v + C, down[v], down[v]);
            if (i + 1 < R && j + 1 < C) {
                long long w = corner[i * (C - 1) + j];
                net.link(v, v + C + 1, w, w);
                net.link(v + 1, v + C, w, w);
            }
        }
    }
    return base + net.flow(source, sink);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int R, C;
    cin >> R >> C;
    vector<int> day(R * C), night(R * C), right(R * (C - 1)), down((R - 1) * C), corner((R - 1) * (C - 1));
    for (auto* table : {&day, &night, &right, &down, &corner})
        for (int& v : *table) cin >> v;
    cout << cheapestPlan(R, C, day, night, right, down, corner) << '\n';
    return 0;
}
