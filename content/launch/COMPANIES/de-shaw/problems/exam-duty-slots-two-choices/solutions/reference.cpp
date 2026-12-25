#include <bits/stdc++.h>
using namespace std;

// Teacher i may take slot a[i] for free or b[i] for w[i]. Return the smallest total, or -1.
long long cheapestDuty(int m, const vector<int>& a, const vector<int>& b, const vector<long long>& w) {
    int n = a.size();
    vector<vector<int>> near(m + 1);
    for (int i = 0; i < n; i++) {
        near[a[i]].push_back(i);
        if (b[i] != a[i]) near[b[i]].push_back(i);
    }
    auto pay = [&](int i, int slot) { return slot == b[i] && a[i] != b[i] ? w[i] : 0LL; };
    vector<char> seen(m + 1, 0), used(n, 0);
    vector<long long> cost(m + 1, 0);
    long long total = 0;
    for (int first = 1; first <= m; first++) {
        if (seen[first]) continue;
        seen[first] = 1;
        vector<int> order = {first};
        vector<array<int, 3>> tree;
        int extra = -1;
        long long start = 0;
        for (size_t at = 0; at < order.size(); at++) {
            int slot = order[at];
            for (int i : near[slot]) {
                if (used[i]) continue;
                used[i] = 1;
                int other = a[i] + b[i] - slot;
                if (!seen[other]) {
                    seen[other] = 1;
                    order.push_back(other);
                    tree.push_back({slot, other, i});
                    start += pay(i, other);
                } else if (extra < 0) extra = i;
                else return -1;
            }
        }
        cost[first] = start;
        for (auto [up, down, i] : tree) {
            cost[down] = cost[up] - pay(i, down) + pay(i, up);  // viz: move
        }
        if (extra < 0) {
            long long best = cost[first];
            for (int s : order) best = std::min(best, cost[s]);
            total += best;
        } else {
            int x = a[extra], y = b[extra];
            total += std::min(cost[x] + pay(extra, x), cost[y] + pay(extra, y));
        }
    }
    return total;
}
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(n);
    vector<long long> w(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i] >> w[i];
    cout << cheapestDuty(m, a, b, w) << '\n';
    return 0;
}
