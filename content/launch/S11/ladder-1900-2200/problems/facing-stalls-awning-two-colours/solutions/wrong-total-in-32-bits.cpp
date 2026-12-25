#include <bits/stdc++.h>
using namespace std;

struct Arc {
    int to;
    long long cap;
};

struct Net {
    vector<Arc> arcs;
    vector<vector<int>> head;
    vector<int> level, at;
    int sink;

    void join(int x, int y, long long forward, long long backward) {
        head[x].push_back(arcs.size());
        arcs.push_back({y, forward});
        head[y].push_back(arcs.size());
        arcs.push_back({x, backward});
    }

    long long push(int x, long long limit) {
        if (x == sink) return limit;
        for (; at[x] < (int)head[x].size(); at[x]++) {
            int e = head[x][at[x]];
            int y = arcs[e].to;
            if (arcs[e].cap && level[y] == level[x] + 1) {
                long long got = push(y, min(limit, arcs[e].cap));
                if (got) {
                    arcs[e].cap -= got;
                    arcs[e ^ 1].cap += got;
                    return got;
                }
            }
        }
        return 0;
    }
};

// north i costs nr[i] or nb[i], south j costs sr[j] or sb[j]; crossing k fines c[k] for equal colours.
long long cheapestAwnings(int p, int q, const vector<int>& nr, const vector<int>& nb, const vector<int>& sr, const vector<int>& sb, const vector<int>& a, const vector<int>& b, const vector<int>& c) {
    Net net;
    net.sink = p + q + 1;
    net.head.resize(net.sink + 1);
    net.level.resize(net.sink + 1);
    for (int i = 0; i < p; i++) {
        net.join(0, i + 1, nb[i], 0);
        net.join(i + 1, net.sink, nr[i], 0);
    }
    for (int j = 0; j < q; j++) {
        net.join(0, p + j + 1, sr[j], 0);
        net.join(p + j + 1, net.sink, sb[j], 0);
    }
    for (size_t k = 0; k < a.size(); k++) net.join(a[k], p + b[k], c[k], c[k]);
    long long total = 0;
    while (true) {
        net.level.assign(net.sink + 1, -1);
        net.level[0] = 0;
        vector<int> order = {0};
        for (size_t i = 0; i < order.size(); i++) {
            int x = order[i];
            for (int e : net.head[x]) {
                int y = net.arcs[e].to;
                if (net.arcs[e].cap && net.level[y] < 0) {
                    net.level[y] = net.level[x] + 1;
                    order.push_back(y);
                }
            }
        }
        if (net.level[net.sink] < 0) return (int)total;
        net.at.assign(net.sink + 1, 0);
        while (long long got = net.push(0, LLONG_MAX))
            total += got;  // viz: push
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int p, q, m;
    cin >> p >> q >> m;
    vector<int> nr(p), nb(p), sr(q), sb(q), a(m), b(m), c(m);
    for (int& x : nr) cin >> x;
    for (int& x : nb) cin >> x;
    for (int& x : sr) cin >> x;
    for (int& x : sb) cin >> x;
    for (int k = 0; k < m; k++) cin >> a[k] >> b[k] >> c[k];
    cout << cheapestAwnings(p, q, nr, nb, sr, sb, a, b, c) << '\n';
    return 0;
}
