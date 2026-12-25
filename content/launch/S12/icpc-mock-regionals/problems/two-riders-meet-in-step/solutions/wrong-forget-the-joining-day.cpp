#include <bits/stdc++.h>
using namespace std;

vector<int> meetingDays(int n, const vector<pair<int, int>>& roads, const vector<pair<int, int>>& asks) {
    const int never = 1000000000;
    vector<int> par(n + 1), sz(n + 1, 1), linked(n + 1, never), flip(n + 1, 0), odd(n + 1, never);
    for (int i = 0; i <= n; i++) par[i] = i;
    for (int day = 1; day <= (int)roads.size(); day++) {
        auto [u, v] = roads[day - 1];
        int cu = 0, cv = 0;
        while (par[u] != u) { cu ^= flip[u]; u = par[u]; }
        while (par[v] != v) { cv ^= flip[v]; v = par[v]; }
        if (u == v) {  // viz: open
            if (cu == cv && odd[u] == never) odd[u] = day;
            continue;
        }
        if (sz[u] < sz[v]) swap(u, v);
        par[v] = u;
        sz[u] += sz[v];
        linked[v] = day;
        flip[v] = cu ^ cv ^ 1;
        if (odd[v] != never && odd[u] == never) odd[u] = day;
    }
    vector<int> result;
    for (auto [a, b] : asks) {
        int ca = 0, cb = 0, joined = 0;
        while (a != b) {
            if (linked[a] < linked[b]) { joined = linked[a]; ca ^= flip[a]; a = par[a]; }
            else if (linked[b] < never) { joined = linked[b]; cb ^= flip[b]; b = par[b]; }
            else break;
        }
        if (a != b) result.push_back(-1);
        else if (ca == cb) result.push_back(joined);
        else {
            int met = joined;
            while (odd[a] == never && par[a] != a) { a = par[a]; }
            joined = met;
            result.push_back(odd[a] == never ? -1 : (odd[a] < joined && par[a] != a ? joined : odd[a]));
        }
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> roads(m), asks(q);
    for (auto& r : roads) cin >> r.first >> r.second;
    for (auto& a : asks) cin >> a.first >> a.second;
    for (int day : meetingDays(n, roads, asks)) cout << day << '\n';
    return 0;
}
