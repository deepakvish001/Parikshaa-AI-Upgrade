#include <bits/stdc++.h>
using namespace std;

static long long goodPairs(const vector<pair<long long, long long>>& points) {
    int m = points.size();
    if (m < 2) return 0;
    vector<pair<long long, long long>> byD = points, byA;
    vector<long long> keys;
    for (auto& p : points) { byA.push_back({p.second, p.first}); keys.push_back(p.second); }
    sort(byD.begin(), byD.end());
    sort(byA.begin(), byA.end());
    sort(keys.begin(), keys.end());
    vector<int> tree(m + 1, 0);
    long long total = 0;
    int at = 0;
    for (auto& [a, d] : byA) {
        for (; at < m && byD[at].first <= a; at++) {
            int i = lower_bound(keys.begin(), keys.end(), byD[at].second) - keys.begin() + 1;
            for (; i <= m; i += i & -i) tree[i]++;
        }
        int below = 0;
        for (int i = lower_bound(keys.begin(), keys.end(), d) - keys.begin(); i > 0; i -= i & -i) below += tree[i];
        total += at - below;
    }
    for (auto& p : points)
        if (p.first <= p.second) total--;
    return total / 2;
}

// r[0] is harbour 1. channels holds {u, v, len}. Return the number of pairs.
long long talkingPairs(int n, const vector<long long>& r, const vector<array<int, 3>>& channels) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto& c : channels) {
        near[c[0]].push_back({c[1], c[2]});
        near[c[1]].push_back({c[0], c[2]});
    }
    vector<char> used(n + 1, 0);
    vector<int> size(n + 1, 0), todo = {1};
    long long total = 0;
    while (!todo.empty()) {
        int root = todo.back();
        todo.pop_back();
        vector<pair<int, int>> order = {{root, 0}};
        for (size_t k = 0; k < order.size(); k++) {
            auto [x, p] = order[k];
            size[x] = 0;
            for (auto& e : near[x])
                if (e.first != p && !used[e.first]) order.push_back({e.first, x});
        }
        int centre = 0;
        for (int k = (int)order.size() - 1; k >= 0; k--) {
            auto [x, p] = order[k];
            size[x]++;
            if (p) size[p] += size[x];
            if (!centre && 2 * size[x] >= (int)order.size()) centre = x;
        }
        used[centre] = 1;
        vector<pair<long long, long long>> everyone = {{0, r[centre - 1]}};
        long long inside = 0;
        for (auto& e : near[centre]) {
            if (used[e.first]) continue;
            vector<pair<long long, long long>> branch;
            vector<tuple<int, int, long long>> stack = {{e.first, centre, e.second}};
            while (!stack.empty()) {
                auto [x, p, d] = stack.back();
                stack.pop_back();
                if (r[x - 1] >= d) branch.push_back({d, r[x - 1] - d});
                for (auto& f : near[x])
                    if (f.first != p && !used[f.first]) stack.push_back({f.first, x, d + f.second});
            }
            inside += goodPairs(branch);  // viz: branch
            everyone.insert(everyone.end(), branch.begin(), branch.end());
            todo.push_back(e.first);
        }
        total += goodPairs(everyone) - inside;  // viz: centre
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> r(n);
    for (auto& x : r) cin >> x;
    vector<array<int, 3>> channels(n - 1);
    for (auto& c : channels) cin >> c[0] >> c[1] >> c[2];
    cout << talkingPairs(n, r, channels) << '\n';
    return 0;
}
