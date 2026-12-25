#include <bits/stdc++.h>
using namespace std;

// Component number of every node; a component is numbered after all the ones it reaches.
vector<int> components(int nodes, const vector<int>& tail, const vector<int>& head) {
    int m = tail.size();
    vector<int> start(nodes + 1, 0), to(m);
    for (int u : tail) start[u + 1]++;
    for (int u = 0; u < nodes; u++) start[u + 1] += start[u];
    vector<int> edge(start.begin(), start.end());
    for (int e = 0; e < m; e++) to[edge[tail[e]]++] = head[e];
    edge.assign(start.begin(), start.end());
    vector<int> seen(nodes, 0), low(nodes, 0), comp(nodes, -1), held, work;
    int timer = 0, parts = 0;
    for (int root = 0; root < nodes; root++) {
        if (seen[root]) continue;
        work.push_back(root);
        while (!work.empty()) {
            int u = work.back();
            if (!seen[u]) {
                seen[u] = low[u] = ++timer;
                held.push_back(u);
            }
            if (edge[u] < start[u + 1]) {
                int v = to[edge[u]++];
                if (!seen[v]) work.push_back(v);
                else if (comp[v] < 0) low[u] = std::min(low[u], seen[v]);
                continue;
            }
            work.pop_back();
            if (!work.empty()) low[work.back()] = std::min(low[work.back()], low[u]);
            if (low[u] == seen[u]) {
                int w;
                do {
                    w = held.back();
                    held.pop_back();
                    comp[w] = parts;
                } while (w != u);
                parts++;
            }
        }
    }
    return comp;
}

// times[i] = {x, y} of actor i + 1; bans holds {a, p, b, q}. Return the smallest spread, or -1.
int closestCallTimes(int n, const vector<array<int, 2>>& times, const vector<array<int, 4>>& bans) {
    vector<pair<int, int>> points;
    for (int i = 0; i < n; i++)
        for (int p = 0; p < 2; p++) points.push_back({times[i][p], 2 * i + p});
    sort(points.begin(), points.end());
    vector<int> tail, head;
    for (const auto& r : bans) {
        int first = 2 * r[0] + r[1] - 3, second = 2 * r[2] + r[3] - 3;
        tail.push_back(first);
        head.push_back(second ^ 1);
        tail.push_back(second);
        head.push_back(first ^ 1);
    }
    vector<int> inside(2 * n, 0), openCount(n, 0);
    auto satisfiable = [&]() {
        vector<int> t = tail, h = head;
        for (int v = 0; v < 2 * n; v++)
            if (!inside[v]) {
                t.push_back(v);
                h.push_back(v ^ 1);
            }
        vector<int> comp = components(2 * n, t, h);
        for (int i = 0; i < n; i++)
            if (comp[2 * i] == comp[2 * i + 1]) return false;
        return true;
    };
    int present = 0, best = -1, left = 0;
    for (const auto& point : points) {
        int value = point.first, v = point.second;
        inside[v] = 1;
        if (++openCount[v / 2] == 1) present++;
        while (present == n && satisfiable()) {  // viz: grow
            int start = points[left].first, u = points[left].second;
            if (best < 0 || value - start < best) best = value - start;  // viz: keep
            left++;
            inside[u] = 0;
            if (--openCount[u / 2] == 0) present--;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 2>> times(n);
    for (auto& t : times) cin >> t[0] >> t[1];
    vector<array<int, 4>> bans(m);
    for (auto& r : bans) cin >> r[0] >> r[1] >> r[2] >> r[3];
    cout << closestCallTimes(n, times, bans) << '\n';
    return 0;
}
