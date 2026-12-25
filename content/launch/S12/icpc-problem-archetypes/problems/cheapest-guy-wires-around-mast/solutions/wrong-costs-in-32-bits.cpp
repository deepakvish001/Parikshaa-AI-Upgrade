#include <bits/stdc++.h>
using namespace std;

static pair<int, double> angleKey(long long x, long long y) {
    if (y == 0) return {x > 0 ? 0 : 1, -1e300};
    return {y > 0 ? 0 : 1, -double(x) / double(y) + 0.0};
}

struct Best {
    long long first, second, pairSum;
};

static const long long NONE = 1000000000000000000LL;

static Best combine(const Best& a, const Best& b) {
    return {min(a.first, b.first), min(a.second, b.second), min({a.pairSum, b.pairSum, a.first + b.second})};
}
long long cheapestAnchors(const vector<long long>& xs, const vector<long long>& ys, const vector<long long>& costs) {
    map<pair<int, double>, long long> cheap;
    for (size_t i = 0; i < xs.size(); i++) {
        auto own = cheap.emplace(angleKey(xs[i], ys[i]), NONE).first;
        own->second = min(own->second, costs[i]);
        cheap.emplace(angleKey(-xs[i], -ys[i]), NONE);
    }
    vector<long long> cost;
    for (auto& entry : cheap) cost.push_back(entry.second);
    int m = cost.size(), half = m / 2, size = 1;
    while (size < 2 * m) size *= 2;
    vector<Best> tree(2 * size, {NONE, NONE, NONE});
    for (int k = 0; k < 2 * m; k++) tree[size + k] = {cost[k % m], cost[(k + half) % m], NONE};
    for (int node = size - 1; node > 0; node--) tree[node] = combine(tree[2 * node], tree[2 * node + 1]);
    long long best = NONE;
    for (int a = 0; a < m; a++) {
        if (cost[a] == NONE) continue;
        int start = (a + half) % m;
        int low = start + 1 + size, high = start + half + size;
        Best left = {NONE, NONE, NONE}, right = {NONE, NONE, NONE};
        for (; low < high; low /= 2, high /= 2) {
            if (low & 1) left = combine(left, tree[low++]);
            if (high & 1) right = combine(tree[--high], right);
        }
        long long add = combine(left, right).pairSum;
        long long total = add < NONE ? int(cost[a] + add) : NONE;
        best = min(best, total);  // viz: try
    }
    vector<long long> lines;
    for (int k = 0; k < half; k++)
        if (cost[k] < NONE && cost[k + half] < NONE) lines.push_back(cost[k] + cost[k + half]);
    sort(lines.begin(), lines.end());
    if (lines.size() > 1) best = min(best, lines[0] + lines[1]);
    return best < NONE ? best : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> xs(n), ys(n), costs(n);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i] >> costs[i];
    cout << cheapestAnchors(xs, ys, costs) << '\n';
    return 0;
}
