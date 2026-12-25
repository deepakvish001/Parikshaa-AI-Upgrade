#include <bits/stdc++.h>
using namespace std;

const long long INF = 1000000000000LL;

struct Net {
    struct Edge {
        int to;
        long long cap;
    };
    vector<Edge> edges;
    vector<vector<int>> head;
    vector<int> level, at;
    Net(int n) : head(n + 1), level(n + 1), at(n + 1) {}
    void add(int u, int v, long long c) {
        head[u].push_back(edges.size());
        edges.push_back({v, c});
        head[v].push_back(edges.size());
        edges.push_back({u, 0});
    }
    bool layers(int s, int t) {
        fill(level.begin(), level.end(), -1);
        level[s] = 0;
        vector<int> order{s};
        for (size_t i = 0; i < order.size(); i++) {
            int u = order[i];
            for (int e : head[u])
                if (edges[e].cap && level[edges[e].to] < 0) {
                    level[edges[e].to] = level[u] + 1;
                    order.push_back(edges[e].to);
                }
        }
        return level[t] >= 0;
    }
    long long push(int u, int t, long long limit) {
        if (u == t) return limit;
        for (int& i = at[u]; i < (int)head[u].size(); i++) {
            int e = head[u][i], v = edges[e].to;
            if (!edges[e].cap || level[v] != level[u] + 1) continue;
            long long got = push(v, t, std::min(limit, edges[e].cap));
            if (got) {
                edges[e].cap -= got;
                edges[e ^ 1].cap += got;
                return got;
            }
        }
        return 0;
    }
    long long flow(int s, int t) {
        long long total = 0;
        while (layers(s, t)) {
            fill(at.begin(), at.end(), 0);
            while (long long got = push(s, t, INF * 100)) total += got;
        }
        return total;
    }
};

vector<long long> fishPerNight(int n, const vector<array<int, 3>>& links, const vector<pair<int, int>>& hired, const vector<vector<long long>>& nights) {
    int k = hired.size();
    vector<long long> base;
    for (int mask = 0; mask < (1 << k); mask++) {
        Net net(n);
        for (auto& l : links) net.add(l[0], l[1], l[2]);
        for (int i = 0; i < k; i++)
            if (!(mask >> i & 1)) net.add(hired[i].first, hired[i].second, INF);
        base.push_back(net.flow(1, n));  // viz: cut
    }
    vector<long long> answers;
    for (auto& night : nights) {
        long long best = base[0];
        for (int mask = 1; mask < (1 << k); mask++) {
            if ((mask & (mask - 1)) && mask != (1 << k) - 1) continue;
            long long value = base[mask];
            for (int i = 0; i < k; i++)
                if (mask >> i & 1) value += night[i];
            best = std::min(best, value);
        }
        answers.push_back(best);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, q;
    cin >> n >> m >> k >> q;
    vector<array<int, 3>> links(m);
    for (auto& l : links) cin >> l[0] >> l[1] >> l[2];
    vector<pair<int, int>> hired(k);
    for (auto& h : hired) cin >> h.first >> h.second;
    vector<vector<long long>> nights(q, vector<long long>(k));
    for (auto& night : nights)
        for (auto& x : night) cin >> x;
    for (long long a : fishPerNight(n, links, hired, nights)) cout << a << '\n';
    return 0;
}
