#include <bits/stdc++.h>
using namespace std;

// Door i+1 joins doors[i] and is bricked on day i+1 if i+1 <= d.
vector<int> partDays(int n, int d, const vector<pair<int, int>>& doors, const vector<pair<int, int>>& pairs) {
    vector<int> parent(n + 1), sz(n + 1, 1), stamp(n + 1, d + 1);
    for (int i = 0; i <= n; i++) parent[i] = i;
    for (int i = (int)doors.size(); i >= 1; i--) {
        int u = doors[i - 1].first, v = doors[i - 1].second;
        function<int(int)> root = [&](int a) { if (parent[a] == a) return a; int r = root(parent[a]); if (r != parent[a]) { stamp[a] = min(stamp[a], stamp[parent[a]]); parent[a] = r; } return r; };
        u = root(u);
        v = root(v);
        if (u == v) continue;
        if (sz[u] < sz[v]) swap(u, v);
        parent[v] = u;
        sz[u] += sz[v];
        stamp[v] = min(i, d + 1);  // viz: join
    }
    vector<int> answer;
    for (auto [x, y] : pairs) {
        int best = d + 1;
        while (x != y) {
            if (sz[x] > sz[y]) swap(x, y);
            if (parent[x] == x) {
                best = 0;
                break;
            }
            best = min(best, stamp[x]);
            x = parent[x];
        }
        answer.push_back(best == d + 1 ? -1 : best);  // viz: pair
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, d, k;
    cin >> n >> m >> d >> k;
    vector<pair<int, int>> doors(m), pairs(k);
    for (auto& e : doors) cin >> e.first >> e.second;
    for (auto& e : pairs) cin >> e.first >> e.second;
    for (int a : partDays(n, d, doors, pairs)) cout << a << ' ';
    cout << '\n';
    return 0;
}
