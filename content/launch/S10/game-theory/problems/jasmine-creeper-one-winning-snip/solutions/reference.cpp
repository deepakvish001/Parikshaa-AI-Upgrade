#include <bits/stdc++.h>
using namespace std;

// p[v] is the parent of joint v (v >= 2). Return {count, smallest joint}.
pair<int, int> winningSnips(int n, const vector<int>& p) {
    vector<int> g(n + 1, 0), want(n + 1, -1);
    for (int v = n; v >= 2; v--) g[p[v]] ^= g[v] + 1;
    want[1] = g[1] ? 0 : -1;
    int cnt = 0, first = 0;
    for (int v = 2; v <= n; v++) {
        int u = p[v];
        if (want[u] < 0) continue;  // viz: joint
        int branch = g[u] ^ (g[v] + 1) ^ want[u];
        if (branch == 0) {
            cnt++;
            if (!first) first = v;
        }
        want[v] = branch - 1;
    }
    return {cnt, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> p[i];
    auto [cnt, first] = winningSnips(n, p);
    cout << cnt << ' ' << first << '\n';
    return 0;
}
