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
// lanes holds {u, v, lo, hi} with u < v. Return the fewest crews, or -1.
long long fewestCrews(int n, const vector<array<int, 4>>& lanes) {
    int source = 0, sink = n + 1;
    Net net(n + 2);
    vector<long long> owe(n + 2, 0);
    for (auto& l : lanes) {
        owe[l[0]] -= l[2];
        owe[l[1]] += l[2];  // viz: owe
        net.add(l[0], l[1], 1000000000000LL);
    }
    long long need = 0;
    for (int s = 1; s <= n; s++) {
        if (owe[s] > 0) {
            net.add(source, s, owe[s]);
            need += owe[s];
        } else if (owe[s] < 0) {
            net.add(s, sink, -owe[s]);
        }
    }
    int back = net.to.size();
    net.add(n, 1, 1000000000000LL);
    if (net.run(source, sink) < need) return -1;
    long long first = net.cap[back + 1];
    net.cap[back] = net.cap[back + 1] = 0;
    return first - net.run(n, 1);  // viz: less
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 4>> lanes(m);
    for (auto& l : lanes) cin >> l[0] >> l[1] >> l[2] >> l[3];
    cout << fewestCrews(n, lanes) << '\n';
    return 0;
}
