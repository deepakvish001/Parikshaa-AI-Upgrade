#include <bits/stdc++.h>
using namespace std;

// roads holds pairs (u, v), villages are 1..n. Return the smallest total.
long long cheapestOpening(int n, const vector<long long>& weight, const vector<pair<int, int>>& roads) {
    vector<int> near(n, 0);
    for (auto [u, v] : roads) {
        near[u - 1] |= 1 << (v - 1);
        near[v - 1] |= 1 << (u - 1);
    }
    vector<long long> best(1 << n, 0);
    for (int mask = 1; mask < (1 << n); mask++) {
        long long low = LLONG_MAX;
        int rest = mask;
        while (rest) {
            int group = rest & -rest, todo = group;
            long long total = 0;
            while (todo) {
                int i = __builtin_ctz(todo);
                todo &= todo - 1;
                total += weight[i];
                int fresh = near[i] & mask & ~group;
                group |= fresh;
                todo |= fresh;
            }
            rest &= ~group;
            for (int members = group; members; members &= members - 1) {
                int bit = members & -members;
                low = min(low, best[mask ^ bit] + total);
            }
        }
        best[mask] = low;  // viz: set
    }
    return best[(1 << n) - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> weight(n);
    for (auto& w : weight) cin >> w;
    vector<pair<int, int>> roads(m);
    for (auto& [u, v] : roads) cin >> u >> v;
    cout << cheapestOpening(n, weight, roads) << '\n';
    return 0;
}
