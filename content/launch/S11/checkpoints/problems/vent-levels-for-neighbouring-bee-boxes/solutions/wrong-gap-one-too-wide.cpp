#include <bits/stdc++.h>
using namespace std;

struct Arc {
    int to, back;
    long long cap;
};

struct Flow {
    vector<vector<Arc>> g;
    vector<int> dist, next_arc;
    Flow(int size) : g(size), dist(size), next_arc(size) {}
    void add(int a, int b, long long forward, long long backward = 0) {
        g[a].push_back({b, (int)g[b].size(), forward});
        g[b].push_back({a, (int)g[a].size() - 1, backward});
    }
    long long push(int v, int sink, long long most) {
        if (v == sink) return most;
        for (int& i = next_arc[v]; i < (int)g[v].size(); i++) {
            Arc& e = g[v][i];
            if (e.cap <= 0 || dist[e.to] != dist[v] - 1) continue;
            long long got = push(e.to, sink, min(most, e.cap));
            if (got > 0) {
                e.cap -= got;
                g[e.to][e.back].cap += got;
                return got;
            }
        }
        dist[v] = -1;
        return 0;
    }
    bool levels(int source, int sink) {
        fill(dist.begin(), dist.end(), -1);
        fill(next_arc.begin(), next_arc.end(), 0);
        dist[sink] = 0;
        vector<int> queue{sink};
        for (size_t k = 0; k < queue.size(); k++) {
            int v = queue[k];
            for (const Arc& e : g[v])
                if (dist[e.to] < 0 && g[e.to][e.back].cap > 0) dist[e.to] = dist[v] + 1, queue.push_back(e.to);
        }
        return dist[source] >= 0;
    }
};

// p[i][j] is the cost of level j+1 for box i (0-based); a wall is {u, v, w} with boxes from 1.
long long leastTrouble(int n, int k, int d, const vector<vector<long long>>& p, const vector<array<long long, 3>>& walls) {
    int source = n * (k - 1), sink = source + 1;
    const long long far = 100000000000000LL;
    Flow net(sink + 1);
    for (int i = 0; i < n; i++) {
        int first = i * (k - 1);
        net.add(source, first, p[i][0]);  // viz: chain
        for (int j = 1; j < k - 1; j++) net.add(first + j - 1, first + j, p[i][j], far);
        net.add(first + k - 2, sink, p[i][k - 1]);
    }
    for (const auto& wall : walls) {
        int a = (wall[0] - 1) * (k - 1), b = (wall[1] - 1) * (k - 1);
        for (int j = 0; j < k - 1; j++) net.add(a + j, b + j, wall[2], wall[2]);
        for (int j = 0; j < k - 2 - d; j++) {
            net.add(a + j + d + 1, b + j, far);
            net.add(b + j + d + 1, a + j, far);
        }
    }
    long long total = 0;
    while (net.levels(source, sink)) {
        while (long long got = net.push(source, sink, far)) {
            total += got;  // viz: push
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, d;
    cin >> n >> m >> k >> d;
    vector<vector<long long>> p(n, vector<long long>(k));
    for (auto& row : p)
        for (auto& v : row) cin >> v;
    vector<array<long long, 3>> walls(m);
    for (auto& wall : walls) cin >> wall[0] >> wall[1] >> wall[2];
    cout << leastTrouble(n, k, d, p, walls) << '\n';
    return 0;
}
