#include <bits/stdc++.h>
using namespace std;

long long cheapestSpeakers(int n, const vector<int>& p, const vector<int>& q, const vector<pair<int, int>>& corridors) {
    vector<vector<int>> near(n + 1);
    for (auto [u, v] : corridors) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<int> up(n + 1, 0), order = {1};
    for (int i = 0; i < (int)order.size(); i++) {
        int x = order[i];
        for (int y : near[x])
            if (y != up[x]) up[y] = x, order.push_back(y);
    }
    const long long BIG = 1000000000000000000LL;
    vector<array<long long, 5>> state(n + 1);
    for (int i = n - 1; i >= 0; i--) {
        int x = order[i];
        long long only = 0, heard = BIG, quiet = 0, quietGot = BIG, none4 = 0, got4 = BIG, anySmall = 0, anyBig = 0;
        for (int y : near[x]) {
            if (y == up[x]) continue;
            auto [a, b, c, d, e] = state[y];
            heard = std::min({heard + std::min(c, d), only + d, BIG});
            only = std::min(only + c, BIG);
            quietGot = std::min({quietGot + std::min({b, c, d}), quiet + b, BIG});
            quiet = std::min(quiet + std::min(c, d), BIG);
            got4 = std::min({got4 + std::min({b, c, d, e}), none4 + e, BIG});
            none4 = std::min(none4 + std::min({b, c, d}), BIG);
            anySmall = std::min(anySmall + std::min({b, c, d, e}), BIG);
            anyBig += std::min({a, b, c, d, e});
        }
        long long small = std::min(anySmall + p[x], got4);
        state[x] = {quietGot, only, heard, small, anyBig + q[x]};  // viz: room
    }
    return (int)std::min({state[1][2], state[1][3], state[1][4]});
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n + 1), q(n + 1);
    for (int i = 1; i <= n; i++) cin >> p[i];
    for (int i = 1; i <= n; i++) cin >> q[i];
    vector<pair<int, int>> corridors(n - 1);
    for (auto& [u, v] : corridors) cin >> u >> v;
    cout << cheapestSpeakers(n, p, q, corridors) << '\n';
    return 0;
}
