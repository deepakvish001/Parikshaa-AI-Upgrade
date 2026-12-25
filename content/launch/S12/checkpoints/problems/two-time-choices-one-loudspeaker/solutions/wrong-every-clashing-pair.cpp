#include <bits/stdc++.h>
using namespace std;

// Return a string of '1' / '2', or an empty string when there is no plan.
string planAnnouncements(const vector<int>& p, const vector<int>& q, const vector<int>& d) {
    int n = d.size(), total = 2 * n;
    vector<int> begin(total), finish(total), order(total), starts(total), place(total);
    for (int i = 0; i < n; i++) {
        begin[2 * i] = p[i];
        begin[2 * i + 1] = q[i];
        finish[2 * i] = p[i] + d[i];
        finish[2 * i + 1] = q[i] + d[i];
    }
    iota(order.begin(), order.end(), 0);
    stable_sort(order.begin(), order.end(), [&](int a, int b) { return begin[a] < begin[b]; });
    for (int k = 0; k < total; k++) {
        starts[k] = begin[order[k]];
        place[order[k]] = k;
    }
    int size = 1;
    while (size < total) size *= 2;
    int count = total + 4 * size;
    vector<vector<int>> graph(count);
    auto implies = [&](int u, int v) {
        graph[u].push_back(v);
        graph[v ^ 1].push_back(u ^ 1);
    };
    for (int node = 2; node < 2 * size; node++) implies(total + 2 * (node / 2), total + 2 * node);
    for (int k = 0; k < total; k++) implies(total + 2 * (size + k), order[k] ^ 1);
    for (int x = 0; x < total; x++) {
        for (int y = 0; y < total; y++)
            if ((x ^ y) > 1 && begin[y] >= begin[x] && begin[y] < finish[x]) implies(x, y ^ 1);
    }
    for (int x = total; x < total; x++) {
        int lo = lower_bound(starts.begin(), starts.end(), begin[x]) - starts.begin();
        int hi = lower_bound(starts.begin(), starts.end(), finish[x]) - starts.begin();
        int cut = lo;  // viz: ban
        int skips[3] = {min(place[x], place[x ^ 1]), max(place[x], place[x ^ 1]), hi};
        for (int skip : skips) {
            int left = cut + size, right = min(skip, hi) + size;
            while (left < right) {
                if (left & 1) implies(x, total + 2 * left++);
                if (right & 1) implies(x, total + 2 * --right);
                left /= 2;
                right /= 2;
            }
            cut = max(cut, skip + 1);
        }
    }
    vector<int> index(count, 0), low(count), comp(count, -1), next_edge(count, 0), stk, work;
    int timer = 0, parts = 0;
    for (int root = 0; root < count; root++) {
        if (index[root]) continue;
        index[root] = low[root] = ++timer;
        stk.push_back(root);
        work.push_back(root);
        while (!work.empty()) {
            int v = work.back();
            if (next_edge[v] < (int)graph[v].size()) {
                int u = graph[v][next_edge[v]++];
                if (!index[u]) {
                    index[u] = low[u] = ++timer;
                    stk.push_back(u);
                    work.push_back(u);
                } else if (comp[u] < 0) {
                    low[v] = min(low[v], index[u]);
                }
                continue;
            }
            work.pop_back();
            if (!work.empty()) low[work.back()] = min(low[work.back()], low[v]);
            if (low[v] == index[v]) {
                int u;
                do {
                    u = stk.back();
                    stk.pop_back();
                    comp[u] = parts;
                } while (u != v);
                parts++;
            }
        }
    }
    string plan;
    for (int i = 0; i < n; i++) {
        if (comp[2 * i] == comp[2 * i + 1]) return "";
        plan += comp[2 * i] < comp[2 * i + 1] ? '1' : '2';
    }
    return plan;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n), q(n), d(n);
    for (int i = 0; i < n; i++) cin >> p[i] >> q[i] >> d[i];
    string plan = planAnnouncements(p, q, d);
    if (plan.empty()) cout << "NO\n";
    else cout << "YES\n" << plan << '\n';
    return 0;
}
