#include <bits/stdc++.h>
using namespace std;

// Component id of every module, using only the first k links (no recursion).
vector<int> groups(int n, int k, const vector<int>& u, const vector<int>& v) {
    vector<int> head(n + 1, -1), nxt(k), order(n + 1, 0), low(n + 1, 0), comp(n + 1, 0), edge(n + 1), path, stk;
    for (int i = 0; i < k; i++) {
        nxt[i] = head[u[i]];
        head[u[i]] = i;
    }
    int timer = 0, found = 0;
    for (int root = 1; root <= n; root++) {
        if (order[root]) continue;
        order[root] = low[root] = ++timer;
        edge[root] = head[root];
        path.push_back(root);
        stk.push_back(root);
        while (!path.empty()) {
            int x = path.back();
            if (edge[x] >= 0) {
                int y = v[edge[x]];
                edge[x] = nxt[edge[x]];
                if (!order[y]) {
                    order[y] = low[y] = ++timer;
                    edge[y] = head[y];
                    path.push_back(y);
                    stk.push_back(y);
                } else if (!comp[y] && order[y] < low[x]) {
                    low[x] = order[y];
                }
                continue;
            }
            path.pop_back();
            if (!path.empty() && low[x] < low[path.back()]) low[path.back()] = low[x];
            if (low[x] == order[x]) {
                found++;
                int y;
                do {
                    y = stk.back();
                    stk.pop_back();
                    comp[y] = found;
                } while (y != x);
            }
        }
    }
    return comp;
}

// Commit i (0-based here) adds u[i] -> v[i] of type t[i]. Return the 1-based commit, or 0.
int firstBreak(int n, int m, const vector<int>& u, const vector<int>& v, const vector<int>& t) {
    int low = 1, high = m + 1;  // viz: begin
    while (low < high) {
        int mid = (low + high) / 2;
        vector<int> comp = groups(n, mid, u, v);
        bool bad = false;
        for (int i = 0; i < mid; i++)
            if (t[i] && comp[u[i]] == comp[v[i]]) bad = true;
        if (bad) high = mid;  // viz: test
        else low = mid + 1;
    }
    return low <= m ? low : 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m), t(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> t[i];
    cout << firstBreak(n, m, u, v, t) << '\n';
    return 0;
}
