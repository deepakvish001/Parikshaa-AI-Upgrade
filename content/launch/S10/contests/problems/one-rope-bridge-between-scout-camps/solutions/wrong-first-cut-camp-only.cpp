#include <bits/stdc++.h>
using namespace std;

static int disc[100005], low[100005], up[200005], sz[200005], wt[200005], depth[200005], heavy[200005], head_[200005];
static vector<int> adj[100005];
// trails and hikes hold pairs. Return one count per hike.
vector<long long> bridgeChoices(int n, const vector<pair<int, int>>& trails, const vector<pair<int, int>>& hikes) {
    for (auto& e : trails) {
        adj[e.first].push_back(e.second);
        adj[e.second].push_back(e.first);
    }
    int clock = 1, blocks = n;
    disc[1] = low[1] = 1;
    vector<int> held, todo = {1}, at(n + 1, 0), from(n + 1, 0);
    while (!todo.empty()) {
        int x = todo.back();
        if (at[x] < (int)adj[x].size()) {
            int y = adj[x][at[x]++];
            if (!disc[y]) {
                disc[y] = low[y] = ++clock;
                from[y] = x;
                held.push_back(y);
                todo.push_back(y);
            } else if (y != from[x]) {
                low[x] = std::min(low[x], disc[y]);
            }
            continue;
        }
        todo.pop_back();
        int p = from[x];
        if (!p) continue;
        low[p] = std::min(low[p], low[x]);
        if (low[x] >= disc[p]) {
            up[++blocks] = p;
            while (true) {
                int y = held.back();
                held.pop_back();
                up[y] = blocks;
                if (y == x) break;
            }
        }
    }
    vector<vector<int>> kids(blocks + 1);
    for (int x = 2; x <= blocks; x++) kids[up[x]].push_back(x);
    vector<int> order = {1};
    for (size_t i = 0; i < order.size(); i++)
        for (int y : kids[order[i]]) {
            depth[y] = depth[order[i]] + 1;
            order.push_back(y);
        }
    for (int i = (int)order.size() - 1; i >= 0; i--) {
        int x = order[i];
        sz[x] += x <= n;
        wt[x] += 1;
        sz[up[x]] += sz[x];
        wt[up[x]] += wt[x];
    }
    for (int x : order)
        if (x != 1 && (!heavy[up[x]] || wt[x] > wt[heavy[up[x]]])) heavy[up[x]] = x;
    vector<int> line, where(blocks + 1), stack = {1};
    while (!stack.empty()) {
        int h = stack.back();
        stack.pop_back();
        for (int x = h; x; x = heavy[x]) {
            head_[x] = h;
            where[x] = line.size();
            line.push_back(x);
            for (int y : kids[x])
                if (y != heavy[x]) stack.push_back(y);
        }
    }
    auto climb = [&](int x, int k) {
        while (depth[x] - depth[head_[x]] < k) {
            k -= depth[x] - depth[head_[x]] + 1;
            x = up[head_[x]];
        }
        return line[where[x] - k];
    };
    vector<long long> result;
    for (auto& h : hikes) {
        int s = h.first, t = h.second, a = s, b = t;
        while (head_[a] != head_[b]) {
            if (depth[head_[a]] > depth[head_[b]]) a = up[head_[a]];
            else b = up[head_[b]];
        }
        int meet = depth[a] < depth[b] ? a : b;
        int rise = depth[s] - depth[meet], dist = rise + depth[t] - depth[meet];
        long long sides = 0;  // viz: hike
        if (dist >= 4) {
            sides = 1;
            for (int k = 0; k < 2; k++) {
                int start = k ? t : s, far = k ? s : t, own = k ? dist - rise : rise;
                int near = own >= 1 ? climb(start, 1) : climb(far, dist - 1);
                int cut = own >= 2 ? climb(start, 2) : climb(far, dist - 2);
                if (k == 0) sides *= up[near] == cut ? sz[near] : n - sz[cut];
                else {
                    int near2 = rise >= 1 ? climb(s, 1) : climb(t, dist - 1);
                    int cut2 = rise >= 2 ? climb(s, 2) : climb(t, dist - 2);
                    sides *= n - 1 - (up[near2] == cut2 ? sz[near2] : n - sz[cut2]);
                }
            }
        }
        result.push_back(sides);
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> trails(m), hikes(q);
    for (auto& e : trails) cin >> e.first >> e.second;
    for (auto& e : hikes) cin >> e.first >> e.second;
    for (long long x : bridgeChoices(n, trails, hikes)) cout << x << '\n';
    return 0;
}
