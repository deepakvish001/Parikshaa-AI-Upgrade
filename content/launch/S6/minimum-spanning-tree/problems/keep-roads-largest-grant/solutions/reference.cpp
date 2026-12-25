#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

// Each road is {u, v, g}. Return the largest total grant.
long long bestGrant(int n, vector<array<int, 3>>& roads) {
    sort(roads.begin(), roads.end(), [](const array<int, 3>& a, const array<int, 3>& b) { return a[2] > b[2]; });
    vector<int> parent(n + 1);
    iota(parent.begin(), parent.end(), 0);
    long long total = 0;
    for (auto& r : roads) {
        int a = findRoot(parent, r[0]), b = findRoot(parent, r[1]);
        if (a != b) {  // viz: road
            parent[a] = b;
            total += r[2];
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    cout << bestGrant(n, roads) << '\n';
    return 0;
}
