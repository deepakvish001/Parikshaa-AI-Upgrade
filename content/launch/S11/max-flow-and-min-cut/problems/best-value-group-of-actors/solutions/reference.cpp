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
// fee[i] belongs to actor i + 1; pairs holds {u, v, w}. Fill p and q and return the actors.
vector<int> bestGroup(int n, const vector<int>& fee, const vector<array<int, 3>>& pairs, long long& p, long long& q) {
    vector<long long> deg(n + 1, 0);
    p = 0;
    q = 0;
    for (auto& e : pairs) {
        deg[e[0]] += e[2];  // viz: pair
        deg[e[1]] += e[2];
        p += e[2];
    }
    for (int f : fee) q += f;
    while (true) {
        Net net(n + 2);
        long long gain = 0;
        for (int v = 1; v <= n; v++) {
            long long score = q * deg[v] - 2 * p * fee[v - 1];
            if (score > 0) {
                net.add(0, v, score);
                gain += score;
            } else {
                net.add(v, n + 1, -score);
            }
        }
        for (auto& e : pairs) net.add(e[0], e[1], q * e[2], q * e[2]);
        gain -= net.run(0, n + 1);  // viz: cut
        if (gain == 0) {
            vector<char> reach(n + 2, 0);
            reach[n + 1] = 1;
            vector<int> order = {n + 1};
            for (size_t k = 0; k < order.size(); k++)
                for (int e = net.head[order[k]]; e >= 0; e = net.nxt[e])
                    if (net.cap[e ^ 1] > 0 && !reach[net.to[e]]) {
                        reach[net.to[e]] = 1;
                        order.push_back(net.to[e]);
                    }
            vector<int> group;
            for (int v = 1; v <= n; v++)
                if (!reach[v]) group.push_back(v);
            long long g = __gcd(p, q);
            p /= g;
            q /= g;
            return group;
        }
        net.layers(0, n + 1);
        p = 0;
        q = 0;
        for (auto& e : pairs)
            if (net.level[e[0]] >= 0 && net.level[e[1]] >= 0) p += e[2];
        for (int v = 1; v <= n; v++)
            if (net.level[v] >= 0) q += fee[v - 1];
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> fee(n);
    for (int& f : fee) cin >> f;
    vector<array<int, 3>> pairs(m);
    for (auto& e : pairs) cin >> e[0] >> e[1] >> e[2];
    long long p, q;
    vector<int> group = bestGroup(n, fee, pairs, p, q);
    cout << p << ' ' << q << '\n' << group.size() << '\n';
    for (size_t i = 0; i < group.size(); i++) cout << (i ? " " : "") << group[i];
    cout << '\n';
    return 0;
}
