#include <bits/stdc++.h>
using namespace std;

vector<int> splitRooms(int n, int m, int q, const vector<int>& u, const vector<int>& v, const vector<int>& lists) {
    vector<int> head(n + 1);
    vector<int> nxt(2 * m + 1);
    vector<int> to(2 * m + 1);
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        int a = u[i];
        int b = v[i];
        to[2 * i] = b; nxt[2 * i] = head[a]; head[a] = 2 * i;
        to[2 * i + 1] = a; nxt[2 * i + 1] = head[b]; head[b] = 2 * i + 1;
    }
    vector<int> tin(n + 1);
    vector<int> low(n + 1);
    vector<int> par(n + 1);
    vector<int> pe(n + 1);
    vector<int> it(n + 1);
    vector<int> stk(n + 1);
    vector<int> order(n + 1);
    int seen = 1;
    int top = 1;
    order[0] = 1; stk[0] = 1; tin[1] = 1; low[1] = 1; pe[1] = -1; par[1] = 1; it[1] = head[1];
    while (top > 0) {
        int x = stk[top - 1];
        int e = it[x];
        if (e >= 0) {
            it[x] = nxt[e];
            int y = to[e];
            if (tin[y] == 0) {
                par[y] = x; pe[y] = e >> 1; it[y] = head[y];
                order[seen] = y; seen++;
                tin[y] = seen; low[y] = seen;
                stk[top] = y; top++;
            } else if ((e >> 1) != pe[x] && tin[y] < low[x]) low[x] = tin[y];
        } else {
            top--;
            if (top > 0 && low[x] < low[par[x]]) low[par[x]] = low[x];
        }
    }
    int V = 2 * n + 1;
    vector<int> blk(n + 1);
    vector<int> up(2 * n + 1);
    vector<int> bfs(2 * n + 1);
    vector<int> kids(n + 1);
    vector<int> weight(2 * n + 1);
    vector<int> pre(2 * n + 1);
    vector<int> dep(2 * n + 1);
    vector<int> size(2 * n + 1);
    vector<int> heavy(2 * n + 1);
    vector<int> head_of(2 * n + 1);
    vector<int> pos(2 * n + 1);
    vector<int> nxt_pos(2 * n + 1);
    vector<int> at(2 * n + 1);
    vector<int> keys(n + 1);
    int count_nodes = 0;
    bfs[count_nodes] = 1; count_nodes++;
    for (int j = 1; j < seen; j++) {
        int x = order[j];
        int p = par[x];
        blk[x] = low[x] >= tin[p] ? x : blk[p];
        if (blk[x] == x) {
            kids[p]++;
            up[n + x] = p;
            bfs[count_nodes] = n + x; count_nodes++;
        }
        up[x] = n + blk[x];
        bfs[count_nodes] = x; count_nodes++;
    }
    for (int x = 1; x <= n; x++) weight[x] = kids[x] >= (x == 1 ? 2 : 1) ? 1 : 0;
    up[1] = 1;
    pre[1] = weight[1];
    for (int j = 1; j < count_nodes; j++) {
        int x = bfs[j];
        int p = up[x];
        dep[x] = dep[p] + 1;
        pre[x] = pre[p] + (x <= n ? weight[x] : 0);
    }
    for (int j = count_nodes - 1; j > 0; j--) {
        int x = bfs[j];
        int p = up[x];
        size[x]++;
        size[p] += size[x];
        if (heavy[p] == 0 || size[x] > size[heavy[p]]) heavy[p] = x;
    }
    head_of[1] = 1;
    nxt_pos[1] = 1;
    at[0] = 1;
    for (int j = 1; j < count_nodes; j++) {
        int x = bfs[j];
        int p = up[x];
        head_of[x] = heavy[p] == x ? head_of[p] : x;
        pos[x] = nxt_pos[p];
        nxt_pos[p] += size[x];
        nxt_pos[x] = pos[x] + 1;
        at[pos[x]] = x;
    }
    vector<int> out(q);
    int from = 0;
    for (int i = 0; i < q; i++) {
        int k = lists[from];
        from++;
        int listed = 0;
        for (int j = 0; j < k; j++) {
            int room = lists[from + j];
            keys[j] = pos[room];
            listed += weight[room];
        }
        from += k;
        sort(keys.begin(), keys.begin() + k);
        int total = 0;
        int highest = at[keys[0]];
        for (int j = 0; j < k; j++) {
            int x = at[keys[j]];
            int y = at[keys[(j + 1) % k]];
            int both = pre[x] + pre[y];
            while (head_of[x] != head_of[y]) {
                if (dep[head_of[x]] < dep[head_of[y]]) y = up[head_of[y]];
                else x = up[head_of[x]];
            }
            int meet = dep[x] < dep[y] ? x : y;
            total += both - 2 * pre[meet];
            if (dep[meet] < dep[highest]) highest = meet;
        }
        int top_weight = highest <= n ? weight[highest] : 0;
        out[i] = total / 2 - listed > 0 ? total / 2 - listed : 0; // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> u(m), v(m), lists;
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    int x;
    while (cin >> x) lists.push_back(x);
    for (int answer : splitRooms(n, m, q, u, v, lists)) cout << answer << '\n';
    return 0;
}
