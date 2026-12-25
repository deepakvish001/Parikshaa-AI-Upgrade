#include <bits/stdc++.h>
using namespace std;

// arrays are indexed 1..n (parent and length from 2). Return the smallest cost.
long long cheapestTwo(int n, const vector<int>& w, const vector<int>& parent, const vector<int>& length) {
    vector<long long> in(w.begin(), w.end()), down(n + 1, 0), dist(n + 1, 0), everyone(n + 1, 0);
    vector<int> heavy(n + 1, 0), second(n + 1, 0), head(n + 1, 0), nxt(n + 1, 0);
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        in[p] += in[v];
        down[p] += down[v] + in[v] * length[v];
        nxt[v] = head[p];
        head[p] = v;
        if (!heavy[p] || in[v] > in[heavy[p]]) {
            second[p] = heavy[p];
            heavy[p] = v;
        } else if (!second[p] || in[v] > in[second[p]]) {
            second[p] = v;
        }
    }
    long long total = in[1];
    everyone[1] = down[1];
    for (int v = 2; v <= n; v++) {
        dist[v] = dist[parent[v]] + length[v];
        everyone[v] = everyone[parent[v]] + (total - 2 * in[v]) * length[v];
    }
    vector<int> order, level(n + 1, 0), stack = {1}, pos(n + 1), finish(n + 1);
    while (!stack.empty()) {
        int v = stack.back();
        stack.pop_back();
        order.push_back(v);
        for (int c = head[v]; c; c = nxt[c]) {
            level[c] = level[v] + 1;
            if (c != heavy[v]) stack.push_back(c);
        }
        if (heavy[v]) stack.push_back(heavy[v]);
    }
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        pos[v] = i;
        finish[v] = heavy[v] ? finish[heavy[v]] : i + 1;
    }
    auto deepest = [&](int from, long long weight) {
        int lo = pos[from], hi = finish[from] - 1;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (2 * in[order[mid]] > weight) lo = mid;
            else hi = mid - 1;
        }
        return order[lo];
    };
    vector<int> path(n + 1);
    long long best = LLONG_MAX;
    for (int v : order) {
        int depth = level[v];
        path[depth] = v;
        if (v == 1) continue;
        if (parent[v] != deepest(1, total) && v != deepest(1, total)) continue;
        long long mine = in[v], rest = total - mine;
        int low = deepest(v, mine);
        long long cost = everyone[low] - (everyone[v] - down[v]) - rest * (dist[low] - dist[v]);  // viz: below
        int lo = 0, hi = depth - 1;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (2 * in[path[mid]] > total + mine) lo = mid;
            else hi = mid - 1;
        }
        int a = path[lo];
        int c = heavy[a] == path[lo + 1] ? second[a] : heavy[a];
        int high = a;
        if (c && 2 * in[c] > rest) high = deepest(c, rest);
        cost += everyone[high] - down[v] - mine * (dist[v] + dist[high] - 2 * dist[a]);
        if (cost < best) best = cost;  // viz: better
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> w(n + 1, 0), parent(n + 1, 0), length(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> w[i];
    for (int i = 2; i <= n; i++) cin >> parent[i] >> length[i];
    cout << cheapestTwo(n, w, parent, length) << '\n';
    return 0;
}
