#include <bits/stdc++.h>
using namespace std;

pair<int, long long> worstSmoke(int n, int m, int k, const vector<int>& people, const vector<int>& doors, const vector<int>& u, const vector<int>& v) {
    int M = m + k;
    vector<int> U(M + 1);
    vector<int> V(M + 1);
    for (int i = 0; i < m; i++) { U[i] = u[i]; V[i] = v[i]; }
    for (int i = 0; i < k; i++) { U[m + i] = 0; V[m + i] = doors[i]; }
    vector<int> head(n + 1);
    vector<int> nxt(2 * M + 1);
    vector<int> to(2 * M + 1);
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < M; i++) {
        int a = U[i];
        int b = V[i];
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
    order[0] = 0; stk[0] = 0; tin[0] = 1; low[0] = 1; pe[0] = -1; par[0] = 0; it[0] = head[0];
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
    vector<long long> sub(n + 1);
    vector<long long> cut(n + 1);
    for (int j = seen - 1; j > 0; j--) {
        int x = order[j];
        int p = par[x];
        sub[x] += people[x];
        sub[p] += sub[x]; // viz: add
        if (p != 0 && low[x] >= tin[p]) cut[p] += sub[x];
    }
    int best = 1;
    for (int i = 2; i <= n; i++)
        if (cut[i] > cut[best]) best = i;
    return {best, cut[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> people(n + 1, 0), doors(k), u(m), v(m);
    for (int i = 1; i <= n; i++) cin >> people[i];
    for (int& d : doors) cin >> d;
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    auto answer = worstSmoke(n, m, k, people, doors, u, v);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
