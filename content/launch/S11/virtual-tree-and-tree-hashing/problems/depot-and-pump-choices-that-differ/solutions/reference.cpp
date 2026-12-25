#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;

static u64 mix(u64 x) {
    x += 0x9E3779B97F4A7C15ULL;
    x = (x ^ (x >> 30)) * 0xBF58476D1CE4E5B9ULL;
    x = (x ^ (x >> 27)) * 0x94D049BB133111EBULL;
    return x ^ (x >> 31);
}

long long countChoices(int n, const vector<pair<int, int>>& tracks) {
    vector<vector<int>> adj(n + 1);
    for (auto [a, b] : tracks) adj[a].push_back(b), adj[b].push_back(a);
    vector<int> above(n + 1, 0), order = {1};
    for (int i = 0; i < (int)order.size(); i++) {
        int v = order[i];
        for (int u : adj[v])
            if (u != above[v]) above[u] = v, order.push_back(u);
    }
    vector<u64> down(n + 1), up(n + 1);
    vector<long long> downPlaces(n + 1), upPlaces(n + 1);
    vector<pair<u64, long long>> around, depots;
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        u64 code = 1;
        around.clear();
        for (int c : adj[v])
            if (c != above[v]) code += mix(down[c]), around.push_back({down[c], downPlaces[c]});
        sort(around.begin(), around.end());
        long long places = 1;
        for (size_t j = 0; j < around.size(); j++)
            if (!j || around[j].first != around[j - 1].first) places += around[j].second;
        down[v] = code;
        downPlaces[v] = places;
    }
    for (int v : order) {
        around.clear();
        for (int c : adj[v])
            if (c != above[v]) around.push_back({down[c], downPlaces[c]});
        if (v != 1) around.push_back({up[v], upPlaces[v]});
        sort(around.begin(), around.end());
        u64 whole = 1;
        long long total = 0;
        for (size_t j = 0; j < around.size(); j++) {
            whole += mix(around[j].first);
            if (!j || around[j].first != around[j - 1].first) total += around[j].second;
        }
        depots.push_back({whole, total});
        for (int c : adj[v])
            if (c != above[v]) {
                auto from = lower_bound(around.begin(), around.end(), make_pair(down[c], 0LL));
                bool alone = from + 1 == around.end() || (from + 1)->first != down[c];
                up[c] = whole - mix(down[c]);
                upPlaces[c] = 1 + total - (alone ? downPlaces[c] : 0);  // viz: turn
            }
    }
    sort(depots.begin(), depots.end());
    long long ways = 0;
    for (size_t j = 0; j < depots.size(); j++)
        if (!j || depots[j].first != depots[j - 1].first) ways += depots[j].second;
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> tracks(n - 1);
    for (auto& [a, b] : tracks) cin >> a >> b;
    cout << countChoices(n, tracks) << '\n';
    return 0;
}
