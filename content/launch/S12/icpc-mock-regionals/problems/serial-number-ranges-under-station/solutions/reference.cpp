#include <bits/stdc++.h>
using namespace std;

vector<int> answerDispatcher(int n, const vector<int>& parent, const vector<int>& serial, const vector<array<int, 3>>& queries) {
    vector<int> sz(n + 1, 1), heavy(n + 1, 0), head(n + 1, 1), tin(n + 1, 1), slot(n + 1, 2), tree(n + 1, 0), where(n + 1, 0);
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        sz[p] += sz[v];
        if (heavy[p] == 0 || sz[v] > sz[heavy[p]]) heavy[p] = v;
    }
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        head[v] = heavy[p] == v ? head[p] : v;
        tin[v] = slot[p];
        slot[p] += sz[v];
        slot[v] = tin[v] + 1;
    }
    vector<int> value = serial;
    for (int v = 1; v <= n; v++) where[value[v]] = v;
    auto mark = [&](int k, int delta) {
        int a = where[k], b = where[k + 1];
        while (head[a] != head[b]) {
            if (head[a] > head[b]) a = parent[head[a]];
            else b = parent[head[b]];
        }
        for (int i = tin[std::min(a, b)]; i <= n; i += i & -i) tree[i] += delta;
    };
    auto total = [&](int i) {
        int s = 0;
        for (; i > 0; i &= i - 1) s += tree[i];
        return s;
    };
    for (int k = 1; k < n; k++) mark(k, 1);
    vector<int> answer;
    for (auto& query : queries) {
        int kind = query[0], u = query[1], v = query[2];
        if (kind == 2) {
            int inside = total(tin[u] + sz[u] - 1) - total(tin[u] - 1);
            answer.push_back(sz[u] - inside);  // viz: ask
            continue;
        }
        int a = value[u], b = value[v];
        set<int> touched;
        for (int k : {a - 1, a, b - 1, b})
            if (k >= 1 && k < n) touched.insert(k);
        for (int k : touched) mark(k, -1);
        value[u] = b, value[v] = a;  // viz: swap
        where[a] = v, where[b] = u;
        for (int k : touched) mark(k, 1);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), serial(n + 1, 0);
    for (int v = 2; v <= n; v++) cin >> parent[v];
    for (int v = 1; v <= n; v++) cin >> serial[v];
    vector<array<int, 3>> queries(q);
    for (auto& x : queries) cin >> x[0] >> x[1] >> x[2];
    vector<int> answer = answerDispatcher(n, parent, serial, queries);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
