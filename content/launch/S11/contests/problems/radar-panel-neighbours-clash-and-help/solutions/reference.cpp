#include <bits/stdc++.h>
using namespace std;

struct Edge {
    int to, cap, rev;
};

struct Flow {
    vector<vector<Edge>> g;
    vector<int> level, pointer;
    Flow(int n) : g(n), level(n), pointer(n) {}
    void add(int a, int b, int c) {
        g[a].push_back({b, c, (int)g[b].size()});
        g[b].push_back({a, 0, (int)g[a].size() - 1});
    }
    int push(int u, int sink, int limit) {
        if (u == sink) return limit;
        for (int& i = pointer[u]; i < (int)g[u].size(); i++) {
            Edge& e = g[u][i];
            if (e.cap > 0 && level[e.to] == level[u] + 1) {
                int sent = push(e.to, sink, min(limit, e.cap));
                if (sent > 0) {
                    e.cap -= sent;
                    g[e.to][e.rev].cap += sent;
                    return sent;
                }
            }
        }
        return 0;
    }
    long long run(int source, int sink) {
        long long total = 0;
        while (true) {
            fill(level.begin(), level.end(), -1);
            level[source] = 0;
            vector<int> order = {source};
            for (size_t k = 0; k < order.size(); k++)
                for (Edge& e : g[order[k]])
                    if (e.cap > 0 && level[e.to] < 0) {
                        level[e.to] = level[order[k]] + 1;
                        order.push_back(e.to);
                    }
            if (level[sink] < 0) return total;
            fill(pointer.begin(), pointer.end(), 0);
            while (int sent = push(source, sink, INT_MAX)) total += sent;
        }
    }
};

// return the largest score over all sets of on cells
long long bestScore(int h, int w, int P, int Q, const vector<vector<int>>& v) {
    int source = h * w, sink = h * w + 1;
    Flow flow(h * w + 2);
    long long constant = 0;
    vector<int> cost(h * w, 0);
    for (int r = 0; r < h; r++)
        for (int c = 0; c < w; c++) {
            int here = r * w + c;
            bool black = (r + c) % 2;
            if (black) {
                constant -= v[r][c];
                cost[here] += v[r][c];
            } else {
                cost[here] -= v[r][c];
            }
            const int side[2][2] = {{r, c + 1}, {r + 1, c}};
            for (auto& s : side)
                if (s[0] < h && s[1] < w) {
                    int there = s[0] * w + s[1];  // viz: side
                    if (black) flow.add(there, here, P);
                    else flow.add(here, there, P);
                }
            for (int y : {c - 1, c + 1})
                if (r + 1 < h && y >= 0 && y < w) {
                    int there = (r + 1) * w + y;  // viz: corner
                    if (black) {
                        constant -= Q;
                        cost[here] += Q;
                        flow.add(there, here, Q);
                    } else {
                        cost[here] -= Q;
                        flow.add(here, there, Q);
                    }
                }
        }
    for (int here = 0; here < h * w; here++) {
        if (cost[here] > 0) {
            flow.add(here, sink, cost[here]);
        } else {
            constant += cost[here];
            flow.add(source, here, -cost[here]);
        }
    }
    return -(constant + flow.run(source, sink));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w, P, Q;
    cin >> h >> w >> P >> Q;
    vector<vector<int>> v(h, vector<int>(w));
    for (auto& row : v)
        for (int& x : row) cin >> x;
    cout << bestScore(h, w, P, Q, v) << '\n';
    return 0;
}
