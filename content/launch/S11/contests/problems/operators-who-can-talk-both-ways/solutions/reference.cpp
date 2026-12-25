#include <bits/stdc++.h>
using namespace std;

static long long countPairs(vector<pair<int, int>>& items, vector<int>& bit) {
    sort(items.rbegin(), items.rend());
    int size = 1;
    for (auto& it : items) size = max(size, it.second + 1);
    fill(bit.begin(), bit.begin() + size + 1, 0);
    long long total = 0;
    for (auto& it : items) {
        for (int k = min(it.first - it.second + 1, size); k > 0; k -= k & -k) total += bit[k];
        for (int k = it.second + 1; k <= size; k += k & -k) bit[k]++;
    }
    return total;
}

// r[1..n] are the ranges, edges the tunnels. Return the number of pairs.
long long talkingPairs(int n, const vector<int>& r, const vector<pair<int, int>>& edges) {
    vector<int> head(n + 1, -1), nxt, to;
    for (auto& e : edges) {
        to.push_back(e.second); nxt.push_back(head[e.first]); head[e.first] = to.size() - 1;
        to.push_back(e.first); nxt.push_back(head[e.second]); head[e.second] = to.size() - 1;
    }
    vector<char> gone(n + 1, 0);
    vector<int> up(n + 1, 0), sz(n + 1, 0), depth(n + 1, 0), bit(n + 3, 0), order, todo = {1};
    long long pairs = 0;
    auto collect = [&](int start, int from) {
        order.assign(1, start);
        up[start] = from;
        for (size_t i = 0; i < order.size(); i++) {
            int v = order[i];
            for (int e = head[v]; e >= 0; e = nxt[e]) {
                int u = to[e];
                if (u != up[v] && !gone[u]) {
                    up[u] = v;
                    order.push_back(u);
                }
            }
        }
    };
    while (!todo.empty()) {
        int root = todo.back();
        todo.pop_back();
        collect(root, 0);
        for (int v : order) sz[v] = 1;
        int total = order.size(), centre = root;
        for (int i = total - 1; i >= 0; i--) {
            int v = order[i];
            if (2 * sz[v] >= total) {
                centre = v;
                break;
            }
            sz[up[v]] += sz[v];
        }
        gone[centre] = 1;
        vector<pair<int, int>> items = {{r[centre], 0}};
        for (int e = head[centre]; e >= 0; e = nxt[e]) {
            int start = to[e];
            if (gone[start]) continue;
            todo.push_back(start);
            collect(start, centre);
            depth[start] = 1;
            vector<pair<int, int>> branch;
            for (int v : order) {
                if (v != start) depth[v] = depth[up[v]] + 1;
                branch.push_back({r[v], depth[v]});
            }
            items.insert(items.end(), branch.begin(), branch.end());
            // only dishes whose range reaches the centre can pair through it
            vector<pair<int, int>> live;
            for (auto& it : branch)
                if (it.first >= it.second) live.push_back(it);
            pairs -= countPairs(live, bit);
        }
        vector<pair<int, int>> live;
        for (auto& it : items)
            if (it.first >= it.second) live.push_back(it);
        pairs += countPairs(live, bit);  // viz: centre
    }
    return pairs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> r(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> r[i];
    vector<pair<int, int>> edges(n - 1);
    for (auto& e : edges) cin >> e.first >> e.second;
    cout << talkingPairs(n, r, edges) << '\n';
    return 0;
}
