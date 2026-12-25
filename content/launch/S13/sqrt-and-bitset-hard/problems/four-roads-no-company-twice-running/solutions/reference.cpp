#include <bits/stdc++.h>
using namespace std;

// roads[i] = {a, b, company}. Return the number of loop drives with the discount.
long long tollLoops(int n, int k, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> around(n), near(n);
    for (auto [a, b, c] : roads) {
        around[a - 1].push_back({b - 1, c - 1});
        around[b - 1].push_back({a - 1, c - 1});
    }
    vector<int> order(n), place(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int p, int q) {
        return around[p].size() != around[q].size() ? around[p].size() < around[q].size() : p < q;
    });
    for (int i = 0; i < n; i++) place[order[i]] = i;
    for (int i = 0; i < n; i++) {
        for (auto [other, c] : around[order[i]]) near[place[other]].push_back({i, c});
    }
    vector<int> byEnd(n), byStart(n * k), byLast(n * k), exact(n * k * k);
    long long total = 0;
    for (int u = 0; u < n; u++) {
        for (int pass = 0; pass < 2; pass++) {
            for (auto [v, x] : near[u]) {
                if (v >= u) break;
                for (auto [w, y] : near[v]) {
                    if (w >= u) break;
                    if (x == y) continue;
                    int start = w * k + x, last = w * k + y, both = last * k + x;  // viz: middle
                    if (pass == 0) {
                        total += byEnd[w]++;
                        total -= byStart[start]++;
                        total -= byLast[last]++;
                        total += exact[both]++;
                    } else {
                        byEnd[w] = byStart[start] = byLast[last] = exact[both] = 0;
                    }
                }
            }
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    cout << tollLoops(n, k, roads) << '\n';
    return 0;
}
