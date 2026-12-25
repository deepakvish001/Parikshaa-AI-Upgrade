#include <bits/stdc++.h>
using namespace std;

// road i + 1 joins u[i] and v[i]; kind[j - 1] is junction j. Return {road, pairs}.
pair<int, long long> worstRoad(int n, const string& kind, const vector<int>& u, const vector<int>& v) {
    int m = u.size();
    vector<int> head(n + 1, -1), nxt(2 * m), to(2 * m);
    int used = 0;
    for (int i = 0; i < m; i++) {
        to[used] = v[i]; nxt[used] = head[u[i]]; head[u[i]] = used++;
        to[used] = u[i]; nxt[used] = head[v[i]]; head[v[i]] = used++;
    }
    long long allK = 0, allS = 0;
    vector<int> order(n + 1, 0), low(n + 1, 0), ks(n + 1, 0), ss(n + 1, 0), came(n + 1, 0), par(n + 1, 0);
    for (int j = 1; j <= n; j++) {
        ks[j] = kind[j - 1] == 'K';
        ss[j] = kind[j - 1] == 'S';
        allK += ks[j];
        allS += ss[j];
    }
    int clock = 1, road = 0;
    long long best = 0;
    order[1] = low[1] = 1;
    vector<int> stack = {1};
    while (!stack.empty()) {
        int x = stack.back();
        int e = head[x];
        if (e >= 0) {
            head[x] = nxt[e];
            int y = to[e], i = e / 2 + 1;
            if (i == came[x]) continue;
            if (order[y]) {
                low[x] = min(low[x], order[y]);
            } else {
                order[y] = low[y] = ++clock;
                came[y] = i;
                par[y] = x;
                stack.push_back(y);
            }
            continue;
        }
        stack.pop_back();
        if (!stack.empty()) {
            int p = par[x];
            low[p] = min(low[p], low[x]);
            ks[p] += ks[x];
            ss[p] += ss[x];
            long long pairs = 0;
            if (low[x] > order[p]) pairs = ks[x] * (allS - ss[x]) + (allK - ks[x]) * ss[x];
            if (pairs > best || (pairs == best && pairs > 0 && came[x] < road)) best = pairs, road = came[x];
            long long seen = best;  // viz: back
            (void)seen;
        }
    }
    return {road, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string kind;
    cin >> n >> m >> kind;
    vector<int> u(m), v(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    auto [road, pairs] = worstRoad(n, kind, u, v);
    cout << road << ' ' << pairs << '\n';
    return 0;
}
