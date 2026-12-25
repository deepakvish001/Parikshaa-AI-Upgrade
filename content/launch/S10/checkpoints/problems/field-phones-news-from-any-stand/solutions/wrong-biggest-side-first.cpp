#include <bits/stdc++.h>
using namespace std;

// d[i] is the chart time of stand i+1; line i joins u[i] and v[i]. Return n minutes.
vector<int> spreadTimes(const vector<int>& d, const vector<int>& u, const vector<int>& v) {
    int n = d.size();
    vector<vector<int>> near(n);
    for (size_t i = 0; i < u.size(); i++) {
        near[u[i] - 1].push_back(v[i] - 1);
        near[v[i] - 1].push_back(u[i] - 1);
    }
    vector<int> order = {0}, up(n, -1), down(n, 0), above(n, 0), out(n, 0);
    for (int at = 0; at < (int)order.size(); at++) {
        int x = order[at];
        for (int y : near[x])
            if (y != up[x]) {
                up[y] = x;
                order.push_back(y);
            }
    }
    vector<int> count(n, 1);
    for (int at = n - 1; at >= 0; at--) {
        int x = order[at];
        vector<pair<int, int>> sides;
        for (int y : near[x])
            if (y != up[x]) sides.push_back({count[y], down[y]});
        std::sort(sides.rbegin(), sides.rend());
        for (size_t i = 0; i < sides.size(); i++) {
            count[x] += sides[i].first;
            down[x] = std::max(down[x], d[x] + sides[i].second + (int)i + 1);
        }
    }
    for (int x : order) {
        vector<pair<int, int>> sides;
        for (int y : near[x]) sides.push_back({y == up[x] ? above[x] : down[y], y});
        std::sort(sides.rbegin(), sides.rend());
        int deg = sides.size();
        vector<int> before(deg + 1, 0), after(deg + 2, 0);
        for (int i = 1; i <= deg; i++) before[i] = std::max(before[i - 1], sides[i - 1].first + i);
        for (int i = deg; i >= 1; i--) after[i] = std::max(after[i + 1], sides[i - 1].first + i);
        if (deg) out[x] = d[x] + before[deg];  // viz: stand
        for (int i = 1; i <= deg; i++) {
            int y = sides[i - 1].second;
            if (y != up[x] && deg > 1) above[y] = d[x] + std::max(before[i - 1], after[i + 1] - 1);  // viz: down
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n), u(n - 1), v(n - 1);
    for (int& x : d) cin >> x;
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i];
    vector<int> out = spreadTimes(d, u, v);
    for (int i = 0; i < n; i++) cout << out[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
