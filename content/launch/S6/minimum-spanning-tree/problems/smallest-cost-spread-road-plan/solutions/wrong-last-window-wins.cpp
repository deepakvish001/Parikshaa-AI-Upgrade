#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

// Each road is {u, v, c}. Return {spread, total}, or {-1, -1} if impossible.
pair<long long, long long> evenPlan(int n, const vector<array<int, 3>>& roads) {
    if (n == 1) return {0, 0};
    vector<array<int, 3>> ordered;
    for (auto& r : roads) ordered.push_back({r[2], r[0], r[1]});
    sort(ordered.begin(), ordered.end());
    pair<long long, long long> best = {-1, -1};
    vector<int> parent(n + 1);
    for (size_t start = 0; start < ordered.size(); start++) {
        int low = ordered[start][0];
        if (start && ordered[start - 1][0] == low) continue;
        iota(parent.begin(), parent.end(), 0);  // viz: start
        int left = n - 1;
        long long total = 0;
        for (size_t k = start; k < ordered.size(); k++) {
            int c = ordered[k][0];
            if (best.first >= 0 && c - low > best.first) break;
            int a = findRoot(parent, ordered[k][1]), b = findRoot(parent, ordered[k][2]);
            if (a == b) continue;
            parent[a] = b;
            total += c;
            if (--left == 0) {
                pair<long long, long long> found = {c - low, total};
                if (best.first < 0 || found.first <= best.first) best = found;
                break;
            }
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    auto [spread, total] = evenPlan(n, roads);
    if (spread < 0) cout << -1 << '\n';
    else cout << spread << ' ' << total << '\n';
    return 0;
}
