#include <bits/stdc++.h>
using namespace std;

struct Groups {
    vector<int> link;
    int find(int x) {
        while (link[x] != x) x = link[x] = link[link[x]];
        return x;
    }
};
// cables form a tree. Return the number of critical rooms after each added cable.
vector<int> criticalRooms(int n, const vector<pair<int, int>>& cables, const vector<pair<int, int>>& added) {
    vector<vector<int>> near(n + 1);
    for (auto [u, v] : cables) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<array<int, 16>> jump(n + 1);
    vector<int> depth(n + 1, 0), order = {1}, groups(n + 1, 0), top(n + 1, 1);
    jump[1].fill(1);
    for (int i = 0; i < (int)order.size(); i++) {
        int x = order[i];
        for (int y : near[x]) {
            if (y == jump[x][0]) continue;
            depth[y] = depth[x] + 1;
            jump[y][0] = top[y] = x;
            for (int k = 1; k < 16; k++) jump[y][k] = jump[jump[y][k - 1]][k - 1];
            order.push_back(y);
        }
    }
    int critical = 0;
    Groups dsu;
    dsu.link.resize(n + 1);
    for (int x = 1; x <= n; x++) {
        groups[x] = near[x].size();
        critical += groups[x] > 1;
        dsu.link[x] = x;
    }
    vector<int> answers;
    for (auto [u, v] : added) {
        int x = u, y = v;
        if (depth[x] < depth[y]) swap(x, y);
        int gap = depth[x] - depth[y];
        for (int k = 0; k < 16; k++)
            if (gap >> k & 1) x = jump[x][k];
        if (x != y) {
            for (int k = 15; k >= 0; k--)
                if (jump[x][k] != jump[y][k]) {
                    x = jump[x][k];
                    y = jump[y][k];
                }
            x = jump[x][0];
        }
        int meet = x;
        for (int end : {u, v}) {
            if (end == meet) continue;
            int group = dsu.find(end);
            while (depth[top[group]] > depth[meet]) {
                int room = top[group], above = dsu.find(room);
                dsu.link[group] = above;  // viz: merge
                group = above;
                if (--groups[room] == 1) critical--;
            }
        }
        if (u != meet && v != meet) {
            int a = dsu.find(u), b = dsu.find(v);
            if (a != b) {
                if (depth[top[a]] < depth[top[b]]) swap(a, b);
                dsu.link[a] = b;
                if (--groups[meet] == 1) critical--;
            }
        }
        answers.push_back(critical);  // viz: tell
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<int, int>> cables(n - 1), added(q);
    for (auto& e : cables) cin >> e.first >> e.second;
    for (auto& e : added) cin >> e.first >> e.second;
    for (int a : criticalRooms(n, cables, added)) cout << a << '\n';
    return 0;
}
