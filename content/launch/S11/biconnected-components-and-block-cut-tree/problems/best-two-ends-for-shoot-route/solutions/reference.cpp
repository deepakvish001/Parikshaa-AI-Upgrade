#include <bits/stdc++.h>
using namespace std;

long long bestShoot(int n, int m, const vector<int>& value, const vector<int>& u, const vector<int>& v) {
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
    vector<int> blk(n + 1);
    vector<long long> sum(n + 1);
    vector<long long> one(n + 1);
    vector<long long> two(n + 1);
    vector<long long> down(n + 1);
    for (int j = 1; j < seen; j++) {
        int x = order[j];
        blk[x] = low[x] >= tin[par[x]] ? x : blk[par[x]];
    }
    long long best = value[1];
    for (int j = seen - 1; j > 0; j--) {
        int x = order[j];
        int h = blk[x];
        long long go = down[x] > 0 ? down[x] - value[x] : 0;
        sum[h] += value[x];
        if (go > one[h]) { two[h] = one[h]; one[h] = go; }
        else if (go > two[h]) two[h] = go;
        if (h == x) {
            int p = par[x];
            long long whole = sum[h] + value[p];
            long long reach = whole + one[h]; // viz: close
            if (reach + two[h] > best) best = reach + two[h];
            if (down[p] > 0 && down[p] + reach - value[p] > best) best = down[p] + reach - value[p];
            if (reach > down[p]) down[p] = reach;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> value(n + 1, 0), u(m), v(m);
    for (int i = 1; i <= n; i++) cin >> value[i];
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    cout << bestShoot(n, m, value, u, v) << '\n';
    return 0;
}
