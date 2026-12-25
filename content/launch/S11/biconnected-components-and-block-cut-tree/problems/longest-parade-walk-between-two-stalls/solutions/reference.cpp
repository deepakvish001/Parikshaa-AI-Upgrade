#include <bits/stdc++.h>
using namespace std;

// lanes are {a, b, w}. Return the longest repeat-free length for every {u, v}.
vector<long long> longestWalks(int n, const vector<array<int, 3>>& lanes, const vector<pair<int, int>>& queries) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (int i = 0; i < (int)lanes.size(); i++) {
        near[lanes[i][0]].push_back({lanes[i][1], i});
        near[lanes[i][1]].push_back({lanes[i][0], i});
    }
    vector<int> disc(n + 1, 0), low(n + 1, 0), at(n + 1, 0), door(n + 1, -1), block(n + 1, 0), depth(n + 1, 0);
    vector<array<int, 15>> jump(n + 1);
    vector<int> head(n + 1, 1), work = {1}, stk, done;
    vector<long long> deep(n + 1, 0), loop(n + 1, 0), pos(n + 1, 0), lengths = {0};
    int timer = 1;
    disc[1] = low[1] = 1;
    while (!work.empty()) {
        int x = work.back();
        if (at[x] < (int)near[x].size()) {
            auto [to, i] = near[x][at[x]++];
            long long w = lanes[i][2];
            if (!disc[to]) {
                disc[to] = low[to] = ++timer;
                deep[to] = deep[x] + w;
                head[to] = x;
                door[to] = i;
                stk.push_back(to);
                work.push_back(to);
            } else if (i != door[x] && disc[to] < disc[x]) {
                low[x] = min(low[x], disc[to]);
                loop[x] = deep[x] - deep[to] + w;
            }
            continue;
        }
        work.pop_back();
        if (x == 1) continue;
        int p = head[x];
        low[p] = min(low[p], low[x]);
        if (low[x] >= disc[p]) {
            vector<int> members;
            long long length = 0;
            do {
                members.push_back(stk.back());
                stk.pop_back();
                length = max(length, loop[members.back()]);
            } while (members.back() != x);
            for (int y : members) {
                head[y] = p;
                block[y] = lengths.size();
                pos[y] = deep[y] - deep[p];
                done.push_back(y);
            }
            lengths.push_back(length);
        }
    }
    vector<long long> far(n + 1, 0);
    jump[1].fill(1);
    for (int i = (int)done.size() - 1; i >= 0; i--) {
        int y = done[i];
        depth[y] = depth[head[y]] + 1;
        far[y] = far[head[y]] + max(pos[y], lengths[block[y]] - pos[y]);
        jump[y][0] = head[y];
        for (int k = 1; k < 15; k++) jump[y][k] = jump[jump[y][k - 1]][k - 1];
    }
    vector<long long> answers;
    for (auto [u, v] : queries) {
        if (depth[u] < depth[v]) swap(u, v);
        int x = u, y = v, gap = depth[u] - depth[v];
        for (int k = 0; k < 15; k++)
            if (gap >> k & 1) x = jump[x][k];
        if (x == y) {
            answers.push_back(far[u] - far[v]);  // viz: ask
            continue;
        }
        for (int k = 14; k >= 0; k--)
            if (jump[x][k] != jump[y][k]) {
                x = jump[x][k];
                y = jump[y][k];
            }
        if (block[x] == block[y]) {
            long long length = lengths[block[x]], apart = llabs(pos[x] - pos[y]);
            answers.push_back((long long)far[u] - far[x] + far[v] - far[y] + max(apart, length - apart));
        } else {
            answers.push_back((long long)far[u] + far[v] - 2LL * far[head[x]]);
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> lanes(m);
    for (auto& e : lanes) cin >> e[0] >> e[1] >> e[2];
    vector<pair<int, int>> queries(q);
    for (auto& t : queries) cin >> t.first >> t.second;
    for (long long a : longestWalks(n, lanes, queries)) cout << a << '\n';
    return 0;
}
