#include <bits/stdc++.h>
using namespace std;

static int root(vector<int>& parent, int a) {
    while (parent[a] != a) a = parent[a] = parent[parent[a]];
    return a;
}

// x: positions of the posts, increasing. ropes: pairs (u, v), posts from 1. Return the cost.
long long cheapestRopes(const vector<int>& x, const vector<pair<int, int>>& ropes) {
    int n = x.size();
    vector<int> parent(n), degree(n, 0);
    iota(parent.begin(), parent.end(), 0);
    for (auto [u, v] : ropes) {
        degree[u - 1]++;
        degree[v - 1]++;
        parent[root(parent, u - 1)] = root(parent, v - 1);
    }
    long long total = 0;
    int crossing = 0;
    for (int i = 0; i + 1 < n; i++) {
        crossing ^= degree[i] & 1;  // viz: gap
        if (crossing) {
            total += x[i + 1] - x[i];
            parent[root(parent, i)] = root(parent, i + 1);
        }
    }
    vector<array<int, 3>> links;
    int last = -1;
    for (int i = 0; i < n; i++) {
        if (!degree[i]) continue;
        if (last >= 0) links.push_back({x[i] - x[last], last, i});
        last = i;
    }
    sort(links.begin(), links.end());
    for (auto [length, a, b] : links) {
        int ra = root(parent, a), rb = root(parent, b);
        if (ra != rb) {
            parent[ra] = rb;  // viz: link
            total += 2LL * length;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> x(n);
    for (int& p : x) cin >> p;
    vector<pair<int, int>> ropes(m);
    for (auto& r : ropes) cin >> r.first >> r.second;
    cout << cheapestRopes(x, ropes) << '\n';
    return 0;
}
