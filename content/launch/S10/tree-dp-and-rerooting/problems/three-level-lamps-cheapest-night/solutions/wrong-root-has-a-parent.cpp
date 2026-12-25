#include <bits/stdc++.h>
using namespace std;

// level[1..n] and cost[1..n]; road i joins u[i] and v[i]. Return the cost or -1.
long long cheapestNight(int n, const vector<int>& level, const vector<int>& cost, const vector<int>& u, const vector<int>& v) {
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        adj[u[i]].push_back(v[i]);
        adj[v[i]].push_back(u[i]);
    }
    vector<int> parent(n + 1, 0), order = {1};
    for (int at = 0; at < (int)order.size(); at++) {
        int x = order[at];
        for (int y : adj[x])
            if (y != parent[x]) {
                parent[y] = x;
                order.push_back(y);
            }
    }
    const long long far = 1000000000000000000LL;
    // total[x][own][r]: cheapest children of x when x is turned own times and their turns add to r
    vector<array<array<long long, 3>, 3>> total(n + 1);
    for (auto& t : total)
        for (auto& row : t) row = {0, far, far};
    long long best[3][3];
    for (int at = n - 1; at >= 0; at--) {
        int x = order[at];
        for (int own = 0; own < 3; own++)
            for (int up = 0; up < 3; up++) {
                int need = (6 - level[x] - own - up) % 3;
                best[own][up] = min(far, own * (long long)cost[x] + total[x][own][need]);
            }
        int p = parent[x];  // viz: solve
        if (p == 0) continue;
        for (int t = 0; t < 3; t++) {
            array<long long, 3> next = {far, far, far};
            for (int r = 0; r < 3; r++)
                for (int y = 0; y < 3; y++) next[(r + y) % 3] = min(next[(r + y) % 3], total[p][t][r] + best[y][t]);
            total[p][t] = next;  // viz: join
        }
    }
    long long answer = far;
    for (int own = 0; own < 3; own++)
        for (int up = 0; up < 3; up++) answer = min(answer, best[own][up]);
    return answer < far ? answer : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> level(n + 1, 0), cost(n + 1, 0), u(n - 1), v(n - 1);
    for (int i = 1; i <= n; i++) cin >> level[i];
    for (int i = 1; i <= n; i++) cin >> cost[i];
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i];
    cout << cheapestNight(n, level, cost, u, v) << '\n';
    return 0;
}
