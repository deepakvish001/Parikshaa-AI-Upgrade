#include <bits/stdc++.h>
using namespace std;

struct Net {
    vector<int> head, nxt, to, level, it;
    vector<long long> cap;
    Net(int size) : head(size, -1), level(size), it(size) {}
    void half(int u, int v, long long c) {
        to.push_back(v);
        cap.push_back(c);
        nxt.push_back(head[u]);
        head[u] = (int)to.size() - 1;
    }
    void add(int u, int v, long long c, long long back = 0) {
        half(u, v, c);
        half(v, u, back);
    }
    bool layers(int s, int t) {
        fill(level.begin(), level.end(), -1);
        level[s] = 0;
        vector<int> order = {s};
        for (size_t k = 0; k < order.size(); k++) {
            int u = order[k];
            for (int e = head[u]; e >= 0; e = nxt[e])
                if (cap[e] > 0 && level[to[e]] < 0) {
                    level[to[e]] = level[u] + 1;
                    order.push_back(to[e]);
                }
        }
        return level[t] >= 0;
    }
    long long push(int u, int t, long long most) {
        if (u == t) return most;
        for (int& e = it[u]; e >= 0; e = nxt[e]) {
            int v = to[e];
            if (cap[e] > 0 && level[v] == level[u] + 1) {
                long long got = push(v, t, std::min(most, cap[e]));
                if (got > 0) {
                    cap[e] -= got;
                    cap[e ^ 1] += got;
                    return got;
                }
            }
        }
        level[u] = -1;
        return 0;
    }
    long long run(int s, int t) {
        long long total = 0;
        while (layers(s, t)) {
            it = head;
            while (long long got = push(s, t, LLONG_MAX)) total += got;
        }
        return total;
    }
};
// doors holds {u, v, c}. Return the smallest total cost.
long long cheapestSeparation(int n, const vector<array<int, 3>>& doors, int a, int b, int x, int y) {
    const long long huge = 1000000000000000LL;
    long long best = 4 * huge;
    int ends[2][2] = {{x, y}, {x, y}};
    for (auto& pick : ends) {
        Net net(n + 2);
        for (auto& d : doors) net.add(d[0], d[1], d[2], d[2]);  // viz: door
        net.add(0, a, huge);
        net.add(0, pick[0], huge);
        net.add(b, n + 1, huge);
        net.add(pick[1], n + 1, huge);
        best = std::min(best, net.run(0, n + 1));  // viz: side
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, a, b, x, y;
    cin >> n >> m >> a >> b >> x >> y;
    vector<array<int, 3>> doors(m);
    for (auto& d : doors) cin >> d[0] >> d[1] >> d[2];
    cout << cheapestSeparation(n, doors, a, b, x, y) << '\n';
    return 0;
}
