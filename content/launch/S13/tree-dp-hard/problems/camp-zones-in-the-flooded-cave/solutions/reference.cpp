#include <bits/stdc++.h>
using namespace std;

// up[i] for i = 2..n; floods has one list of caverns for each forecast. Return the answers.
vector<int> campZones(int n, const vector<int>& up, const vector<vector<int>>& floods) {
    const int P = 1009;
    vector<int> sz(n + 1, 1), place(n + 1, 0), room(n + 1, 0), par(n, 0), depth(n, 0);
    for (int v = n; v > 1; v--) sz[up[v]] += sz[v];
    // Every cavern gets its place in a depth-first order; par and depth use places.
    room[1] = 1;
    for (int v = 2; v <= n; v++) {
        int x = place[v] = room[up[v]];
        room[up[v]] += sz[v];
        room[v] = x + 1;
        par[x] = place[up[v]];
        depth[x] = depth[par[x]] + 1;
    }
    vector<int> inv(P, 1);
    for (int i = 2; i < P; i++) inv[i] = (P - P / i) * inv[P % i] % P;
    vector<int> prod(n, 1), zeros(n, 0), plus(n, 0), rest(n, 0);
    for (int x = n - 1; x > 0; x--) {
        plus[x] = zeros[x] ? 1 : (prod[x] + 1) % P;
        if (plus[x]) prod[par[x]] = prod[par[x]] * plus[x] % P;
        else zeros[par[x]]++;
    }
    for (int x = 1; x < n; x++) {
        int left = zeros[par[x]] - (plus[x] == 0);
        rest[x] = left ? 0 : prod[par[x]] * inv[plus[x]] % P;
    }
    int levels = 1;
    while ((1 << levels) <= n) levels++;
    vector<vector<int>> jump(levels, par), mul(levels, rest), add(levels, rest), low(levels, par);
    for (int j = 0; j + 1 < levels; j++) {
        for (int x = 0; x < n; x++) {
            int t = jump[j][x];
            jump[j + 1][x] = jump[j][t];
            mul[j + 1][x] = mul[j][t] * mul[j][x] % P;
            add[j + 1][x] = (mul[j][t] * add[j][x] + add[j][t]) % P;
            int y = x + (1 << j);
            low[j + 1][x] = y < n ? min(low[j][x], low[j][y]) : low[j][x];
        }
    }
    auto meet = [&](int x, int y) {  // the lowest common place, x < y
        int j = 31 - __builtin_clz(y - x);
        return min(low[j][x + 1], low[j][y + 1 - (1 << j)]);
    };
    vector<int> now(n), gone(n), answers, points;
    vector<char> wet(n, 0);
    for (const vector<int>& names : floods) {
        points.clear();
        for (int v : names) points.push_back(place[v]);
        sort(points.begin(), points.end());
        int k = points.size();
        for (int i = 0; i < k; i++) wet[points[i]] = 1;
        for (int i = 0; i + 1 < k; i++) points.push_back(meet(points[i], points[i + 1]));
        points.push_back(0);
        sort(points.begin(), points.end());
        points.erase(unique(points.begin(), points.end()), points.end());
        for (int x : points) now[x] = prod[x], gone[x] = zeros[x];
        int f = 0;
        for (int i = (int)points.size() - 1; i >= 0; i--) {
            int x = points[i];
            f = wet[x] || gone[x] ? 0 : now[x];  // viz: count
            if (i == 0) break;
            int top = meet(points[i - 1], x);
            for (int d = depth[x] - depth[top] - 1, j = 0; d; d >>= 1, j++) {
                if (d & 1) {
                    f = (mul[j][x] * f + add[j][x]) % P;
                    x = jump[j][x];
                }
            }
            if (plus[x] == 0) gone[top]--;
            now[top] = now[top] * inv[plus[x]] % P * (f + 1) % P;
        }
        answers.push_back(f);
        for (int v : names) wet[place[v]] = 0;
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> up(n + 1);
    for (int i = 2; i <= n; i++) cin >> up[i];
    vector<vector<int>> floods(q);
    for (auto& names : floods) {
        int k;
        cin >> k;
        names.resize(k);
        for (int& x : names) cin >> x;
    }
    for (int x : campZones(n, up, floods)) cout << x << '\n';
    return 0;
}
