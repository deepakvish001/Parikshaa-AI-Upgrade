#include <bits/stdc++.h>
using namespace std;

// to[1..n] is the next server, to[0] is unused. Return {t, busy}.
pair<int, int> steadyMoment(int n, const vector<int>& to) {
    vector<int> pointed(n + 1, 0), layer, after;
    for (int v = 1; v <= n; v++) pointed[to[v]]++;
    for (int v = 1; v <= n; v++)
        if (pointed[v] == 0) layer.push_back(v);
    int t = 0, left = n;
    while (!layer.empty()) {
        t++;
        left -= layer.size();
        after.clear();
        for (int v : layer) {
            int u = to[v];
            pointed[u]--;  // viz: drop
            if (pointed[u] == 0) after.push_back(u);
        }
        layer = after;
    }
    return {t, left};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> to(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> to[i];
    auto [t, busy] = steadyMoment(n, to);
    cout << t << ' ' << busy << '\n';
    return 0;
}
