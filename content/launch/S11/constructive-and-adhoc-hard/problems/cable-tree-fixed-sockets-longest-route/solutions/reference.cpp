#include <bits/stdc++.h>
using namespace std;

// d[i] is the degree of lighthouse i+1. Return the cables as {u, v} pairs, or an empty list when impossible.
vector<pair<int, int>> cableTree(const vector<int>& d, int D) {
    int n = d.size();
    long long total = accumulate(d.begin(), d.end(), 0LL);
    if (total != 2LL * n - 2) return {};
    if (n == 2) {
        if (D == 1) return {{1, 2}};
        return {};
    }
    vector<int> inner, leaves;
    for (int i = 1; i <= n; i++) (d[i - 1] > 1 ? inner : leaves).push_back(i);
    stable_sort(inner.begin(), inner.end(), [&](int a, int b) { return d[a - 1] > d[b - 1]; });
    if (D < 2 || D > (int)inner.size() + 1) return {};
    vector<int> places, path(D, 0);
    for (int p = 1; p < D; p++) places.push_back(p);
    stable_sort(places.begin(), places.end(), [&](int a, int b) { return min(a, D - a) > min(b, D - b); });
    for (int i = 0; i < D - 1; i++) path[places[i]] = inner[i];
    vector<pair<int, int>> cables;
    for (int p = 1; p + 1 < D; p++) cables.push_back({path[p], path[p + 1]});
    vector<vector<int>> spare(D);
    for (int p = 1; p < D; p++) {
        int v = path[p], sockets = d[v - 1] - (p > 1) - (p < D - 1);
        spare[min(p, D - p) - 1].insert(spare[min(p, D - p) - 1].end(), sockets, v);
    }
    int room = D - 1;
    for (size_t i = D - 1; i < inner.size(); i++) {
        int v = inner[i];
        while (room > 0 && spare[room].empty()) room--;
        if (room == 0) return {};
        cables.push_back({spare[room].back(), v});
        spare[room].pop_back();
        spare[room - 1].insert(spare[room - 1].end(), d[v - 1] - 1, v);
    }
    size_t next = 0;
    for (auto& row : spare)
        for (int v : row) cables.push_back({v, leaves[next++]});  // viz: hang
    return cables;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, D;
    cin >> n >> D;
    vector<int> d(n);
    for (int& v : d) cin >> v;
    auto cables = cableTree(d, D);
    if (cables.empty()) {
        cout << "NO\n";
        return 0;
    }
    cout << "YES\n";
    for (auto& c : cables) cout << c.first << ' ' << c.second << '\n';
    return 0;
}
