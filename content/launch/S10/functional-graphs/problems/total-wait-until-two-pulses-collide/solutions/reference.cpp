#include <bits/stdc++.h>
using namespace std;

// to[i] for i = 1..n. Return {pairs that collide, sum of their collision minutes}.
pair<long long, long long> collisionSums(int n, const vector<int>& to) {
    vector<int> waiting(n + 1, 0), height(n + 1, 0), heavy(n + 1, 0), order;
    vector<vector<int>> children(n + 1);
    for (int i = 1; i <= n; i++) waiting[to[i]]++;
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) order.push_back(i);
    for (size_t head = 0; head < order.size(); head++) {
        int v = order[head], w = to[v];
        children[w].push_back(v);
        if (heavy[w] == 0 || height[v] + 1 > height[w]) {
            height[w] = height[v] + 1;
            heavy[w] = v;
        }
        if (--waiting[w] == 0) order.push_back(w);
    }
    vector<int> loopLen(n + 1, 0), place(n + 1, 0), base(n + 1, 0), loopNodes;
    int classes = 0;
    for (int s = 1; s <= n; s++) {
        if (!waiting[s] || loopLen[s]) continue;
        vector<int> ring{s};
        for (int x = to[s]; x != s; x = to[x]) ring.push_back(x);
        for (int i = 0; i < (int)ring.size(); i++) {
            int x = ring[i];
            loopLen[x] = ring.size();
            place[x] = i;
            base[x] = classes;
            loopNodes.push_back(x);
        }
        classes += ring.size();
    }
    vector<int> depth(n + 1, 0), root(n + 1, 0);
    vector<char> outside(n + 1, 0);
    for (int x : loopNodes) root[x] = x;
    for (int i = (int)order.size() - 1; i >= 0; i--) {
        int v = order[i];
        outside[v] = 1;
        depth[v] = depth[to[v]] + 1;
        root[v] = root[to[v]];
    }
    vector<vector<int>> atDepth(n + 1);
    for (int v = 1; v <= n; v++) atDepth[depth[v]].push_back(v);
    vector<int> seen(classes, 0);
    long long pairs = 0;
    long long total = 0;
    for (auto& level : atDepth) {
        for (int v : level) {
            int r = root[v];
            int c = base[r] + ((place[r] - depth[v]) % loopLen[r] + loopLen[r]) % loopLen[r];
            pairs += seen[c];
            total += (long long)depth[v] * seen[c];  // viz: pair
            seen[c]++;
        }
    }
    vector<int> tin(n + 1, 0), stack;
    for (int x : loopNodes)
        for (int c : children[x])
            if (outside[c]) stack.push_back(c);
    int timer = 0;
    while (!stack.empty()) {
        int v = stack.back();
        stack.pop_back();
        tin[v] = timer++;
        for (int c : children[v])
            if (c != heavy[v]) stack.push_back(c);
        if (heavy[v]) stack.push_back(heavy[v]);
    }
    vector<int> count_(timer + 1, 0);
    vector<long long> same(n + 1, 0);
    for (int u : order) {
        int at = tin[u];
        count_[at] = 1;
        for (int c : children[u]) {
            if (c == heavy[u]) continue;
            int other = tin[c];
            for (int i = 0; i <= height[c]; i++) {
                long long a = count_[at + 1 + i], b = count_[other + i];
                same[u] += a * b;
                count_[at + 1 + i] = a + b;
            }
        }
        total -= same[u];
        same[to[u]] += same[u];
    }
    return {pairs, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> to(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> to[i];
    auto answer = collisionSums(n, to);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
