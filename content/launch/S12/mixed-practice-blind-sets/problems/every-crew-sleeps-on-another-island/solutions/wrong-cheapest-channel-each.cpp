#include <bits/stdc++.h>
using namespace std;

// channels[i] = {u, v, w}. Return the smallest total fuel.
long long minFuel(int n, const vector<array<int, 3>>& channels) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto& c : channels) {
        near[c[0]].push_back({c[1], c[2]});
        near[c[1]].push_back({c[0], c[2]});
    }
    vector<int> parent(n + 1, 0), order = {1};
    for (size_t i = 0; i < order.size(); i++) {
        int x = order[i];
        for (auto [y, w] : near[x])
            if (y != parent[x]) {
                parent[y] = x;
                order.push_back(y);
            }
    }
    const long long big = 1000000000000000000LL;
    vector<long long> done(n + 1, 0), openCost(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) {
        int x = order[i];
        long long total = 0, loose = 0, extra = big;
        for (auto [y, w] : near[x]) {
            if (y == parent[x]) continue;
            long long skip = done[y];
            long long take = w + min(done[y], openCost[y]);
            total += min(skip, take);
            extra = min(extra, take - skip);
            loose = min(big, loose + skip);
        }
        done[x] = total + max(extra, 0LL);  // viz: up
        openCost[x] = loose;
    }
    vector<int> pick(n + 1, -1);
    for (int i = 0; i + 1 < n; i++)
        for (int s = 0; s < 2; s++) {
            int x = channels[i][s];
            if (pick[x] < 0 || channels[i][2] < channels[pick[x]][2]) pick[x] = i;
        }
    set<int> chosen(pick.begin() + 1, pick.end());
    long long sum = 0;
    for (int i : chosen) sum += channels[i][2];
    return 2 * sum;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> channels(n - 1);
    for (auto& c : channels) cin >> c[0] >> c[1] >> c[2];
    cout << minFuel(n, channels) << '\n';
    return 0;
}
