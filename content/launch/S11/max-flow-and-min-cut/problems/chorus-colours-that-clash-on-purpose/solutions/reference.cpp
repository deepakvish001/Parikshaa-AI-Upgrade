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
// white and red are r x c, across is r x (c - 1), down is (r - 1) x c. Return the best total.
long long mostApplause(const vector<vector<int>>& white, const vector<vector<int>>& red,
                       const vector<vector<int>>& across, const vector<vector<int>>& down) {
    int r = white.size(), c = white[0].size(), end = r * c + 1;
    Net net(end + 1);
    long long total = 0;
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) {
            int node = i * c + j + 1;
            int w = white[i][j], v = red[i][j];
            if ((i + j) % 2) swap(w, v);
            total += w + v;  // viz: cell
            net.add(0, node, w);
            net.add(node, end, v);
            if (j + 1 < c) {
                total += across[i][j];
                net.add(node, node + 1, across[i][j], across[i][j]);
            }
            if (i + 1 < r) {
                total += down[i][j];
                net.add(node, node + c, down[i][j], down[i][j]);
            }
        }
    return total - net.run(0, end);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    auto table = [](int rows, int cols) {
        vector<vector<int>> t(rows, vector<int>(cols));
        for (auto& row : t)
            for (int& x : row) cin >> x;
        return t;
    };
    auto white = table(r, c);
    auto red = table(r, c);
    auto across = table(r, c - 1);
    auto down = table(r - 1, c);
    cout << mostApplause(white, red, across, down) << '\n';
    return 0;
}
