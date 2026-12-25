#include <bits/stdc++.h>
using namespace std;

static vector<vector<pair<int, int>>> near_;
static vector<char> removed_;
static vector<int> sz;

static long long pairsOf(vector<long long>& s) {
    sort(s.begin(), s.end());
    long long found = 0;
    for (int i = 0, j = (int)s.size() - 1; i < j;) {
        if (s[i] + s[j] >= 0) found += j - i, j--;
        else i++;
    }
    return found;
}

// u[i], v[i], w[i] is stretch i, for i = 0..n-2. Return the number of comfortable pairs.
long long wideRoutes(int n, int T, const vector<int>& u, const vector<int>& v, const vector<int>& w) {
    near_.assign(n + 1, {});
    removed_.assign(n + 1, 0);
    sz.assign(n + 1, 0);
    for (int i = 0; i + 1 < n; i++) {
        near_[u[i]].push_back({v[i], w[i] - T});
        near_[v[i]].push_back({u[i], w[i] - T});
    }
    long long total = 0;
    vector<int> todo{1}, parent(n + 1, 0);
    while (!todo.empty()) {
        int root = todo.back();
        todo.pop_back();
        parent[root] = 0;
        vector<int> order{root};
        for (size_t k = 0; k < order.size(); k++) {
            int x = order[k];
            for (auto [y, d] : near_[x])
                if (y != parent[x] && !removed_[y]) parent[y] = x, order.push_back(y);
        }
        int whole = order.size(), centre = 0;
        for (int x : order) sz[x] = 1;
        for (int k = whole - 1; k >= 0; k--) {
            int x = order[k], heavy = whole - sz[x];
            for (auto [y, d] : near_[x])
                if (y != parent[x] && !removed_[y]) heavy = max(heavy, sz[y]);
            if (heavy * 2 <= whole) { centre = x; break; }
            sz[parent[x]] += sz[x];
        }
        removed_[centre] = 1;
        vector<long long> every{0};
        long long same = 0;
        for (auto [first, step] : near_[centre]) {
            if (removed_[first]) continue;
            vector<long long> branch;
            vector<tuple<int, int, long long>> stack{{first, centre, step}};
            while (!stack.empty()) {
                auto [x, came, value] = stack.back();
                stack.pop_back();
                branch.push_back(value);
                for (auto [y, d] : near_[x])
                    if (y != came && !removed_[y]) stack.push_back({y, x, value + d});
            }
            every.insert(every.end(), branch.begin(), branch.end());
            same += pairsOf(branch);
            todo.push_back(first);
        }
        total += pairsOf(every) - same;  // viz: count
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T;
    cin >> n >> T;
    vector<int> u(n - 1), v(n - 1), w(n - 1);
    for (int i = 0; i + 1 < n; i++) cin >> u[i] >> v[i] >> w[i];
    cout << wideRoutes(n, T, u, v, w) << '\n';
    return 0;
}
