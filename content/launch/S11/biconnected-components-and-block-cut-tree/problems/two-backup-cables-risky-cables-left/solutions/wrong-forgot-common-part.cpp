#include <bits/stdc++.h>
using namespace std;

vector<int> stillRisky(int n, int m, int q, const vector<int>& u, const vector<int>& v, const vector<int>& plans) {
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
    vector<int> br(n + 1);
    vector<int> size(n + 1);
    vector<int> heavy(n + 1);
    vector<int> head_of(n + 1);
    int all = 0;
    for (int j = 1; j < seen; j++) {
        int x = order[j];
        int cut = low[x] > tin[par[x]] ? 1 : 0;
        all += cut;
        br[x] = br[par[x]] + cut;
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
        int ends0 = plans[4 * i];
        int ends1 = plans[4 * i + 1];
        int ends2 = plans[4 * i + 2];
        int ends3 = plans[4 * i + 3];
        int d0 = 0;
        int d1 = 0;
        int d2 = 0;
        int d3 = 0;
        int d4 = 0;
        int d5 = 0;
        for (int t = 0; t < 6; t++) {
            int x = t == 0 ? ends0 : t == 1 ? ends2 : t == 2 ? ends0 : t == 3 ? ends1 : t == 4 ? ends0 : ends1;
            int y = t == 0 ? ends1 : t == 1 ? ends3 : t == 2 ? ends2 : t == 3 ? ends3 : t == 4 ? ends3 : ends2;
            int sx = br[x] + br[y];
            while (head_of[x] != head_of[y]) {
                if (tin[head_of[x]] < tin[head_of[y]]) y = par[head_of[y]];
                else x = par[head_of[x]];
            }
            int d = sx - 2 * br[tin[x] < tin[y] ? x : y];
            if (t == 0) d0 = d;
            else if (t == 1) d1 = d;
            else if (t == 2) d2 = d;
            else if (t == 3) d3 = d;
            else if (t == 4) d4 = d;
            else d5 = d;
        }
        int one = d2 + d3;
        int other = d4 + d5;
        int common = (d0 + d1 - (one < other ? one : other)) / 2;
        if (common < 0) common = 0;
        out[i] = all - d0 - d1 < 0 ? 0 : all - d0 - d1; // viz: plan
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> u(m), v(m), plans(4 * q);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    for (int& x : plans) cin >> x;
    for (int answer : stillRisky(n, m, q, u, v, plans)) cout << answer << '\n';
    return 0;
}
