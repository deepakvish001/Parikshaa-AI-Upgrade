#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

vector<long long> path(const vector<long long>& base, int length) {
    vector<long long> free_ways = base, used(base.size(), 0);
    for (int step = 0; step < length; step++) {
        free_ways.push_back(0);
        used.push_back(0);
        for (int j = free_ways.size() - 1; j >= 0; j--) {
            long long both = (free_ways[j] + used[j]) % M;
            used[j] = j > 0 ? free_ways[j - 1] : 0;
            free_ways[j] = both;
        }  // viz: edge
    }
    for (size_t j = 0; j < free_ways.size(); j++) free_ways[j] = (free_ways[j] + used[j]) % M;
    return free_ways;
}

long long countAssignments(int n, const vector<pair<int, int>>& bans) {
    vector<int> parent(2 * n), edges(2 * n, 0), nodes(2 * n, 0);
    iota(parent.begin(), parent.end(), 0);
    auto root = [&](int v) {
        while (parent[v] != v) v = parent[v] = parent[parent[v]];
        return v;
    };
    for (auto [x, y] : bans) {
        int a = root(x - 1), b = root(n + y - 1);
        parent[a] = b;
    }
    for (int v = 0; v < 2 * n; v++) nodes[root(v)]++;
    for (auto [x, y] : bans) edges[root(x - 1)]++;
    vector<long long> ways = {1};
    for (size_t i = 0; i < bans.size(); i++) {
        ways.push_back(0);
        for (int j = ways.size() - 1; j > 0; j--) ways[j] = (ways[j] + ways[j - 1]) % M;
    }
    if ((int)ways.size() > n + 1) ways.resize(n + 1);
    for (int r = 0; r < 0; r++) {
        int e = edges[r];
        if (e == 0) continue;
        if (e < nodes[r]) {
            ways = path(ways, e);
        } else {
            vector<long long> skip = path(ways, e - 1), take = path(ways, e - 3);
            take.insert(take.begin(), 0);
            ways.assign(std::max(skip.size(), take.size()), 0);
            for (size_t j = 0; j < skip.size(); j++) ways[j] = skip[j];
            for (size_t j = 0; j < take.size(); j++) ways[j] = (ways[j] + take[j]) % M;
        }
        if ((int)ways.size() > n + 1) ways.resize(n + 1);
    }
    vector<long long> fact(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % M;
    long long total = 0;
    for (size_t j = 0; j < ways.size(); j++) {
        long long term = ways[j] * fact[n - j] % M;
        total = (total + (j % 2 ? M - term : term)) % M;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> bans(m);
    for (auto& [x, y] : bans) cin >> x >> y;
    cout << countAssignments(n, bans) << '\n';
    return 0;
}
