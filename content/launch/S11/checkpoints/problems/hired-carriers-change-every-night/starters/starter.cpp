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
    // TODO: your code here
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
