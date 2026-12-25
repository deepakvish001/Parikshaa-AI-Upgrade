#include <bits/stdc++.h>
using namespace std;

vector<int> beatKinds(int n, int m, int q, const vector<int>& u, const vector<int>& v, const vector<int>& s, const vector<int>& t) {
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
    vector<int> dep(n + 1);
    vector<int> blk(n + 1);
    vector<int> bad(n + 1);
    vector<int> odd(n + 1);
    vector<int> size(n + 1);
    vector<int> heavy(n + 1);
    vector<int> head_of(n + 1);
    for (int j = 1; j < seen; j++) {
        int x = order[j];
        dep[x] = dep[par[x]] + 1;
        blk[x] = low[x] >= tin[par[x]] ? x : blk[par[x]];
    }
    for (int i = 0; i < m; i++) {
        int x = u[i];
        int y = v[i];
        if ((dep[x] + dep[y]) % 2 == 0) bad[blk[tin[x] > tin[y] ? x : y]] = 1;
    }
    for (int j = 1; j < seen; j++) {
        int x = order[j];
        odd[x] = odd[par[x]] + bad[blk[x]];
    }
    for (int j = seen - 1; j > 0; j--) {
        int x = order[j];
        int p = par[x];
        size[x]++;
        size[p] += size[x];
        if (heavy[p] == 0 || size[x] > size[heavy[p]]) heavy[p] = x;
    }
    for (int j = 0; j < seen; j++) {
        int x = order[j];
        head_of[x] = (j > 0 && heavy[par[x]] == x) ? head_of[par[x]] : x;
    }
    vector<int> out(q);
    for (int i = 0; i < q; i++) {
        int x = s[i];
        int y = t[i];
        int marks = odd[x] + odd[y];
        int parity = (dep[x] + dep[y]) % 2;
        while (head_of[x] != head_of[y]) {
            if (tin[head_of[x]] < tin[head_of[y]]) y = par[head_of[y]];
            else x = par[head_of[x]];
        }
        int meet = tin[x] < tin[y] ? x : y;
        out[i] = marks > 2 * odd[meet] ? 2 : parity; // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> u(m), v(m), s(q), t(q);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    for (int i = 0; i < q; i++) cin >> s[i] >> t[i];
    for (int answer : beatKinds(n, m, q, u, v, s, t)) cout << answer << '\n';
    return 0;
}
