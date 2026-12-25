#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

// flooded[i] for i = 1..n is 0 or 1; each road is {u, v, c}. Return the cost, or -1.
long long floodPlan(int n, const vector<int>& flooded, vector<array<int, 3>>& roads) {
    if (n == 1) return 0;
    sort(roads.begin(), roads.end(), [](const array<int, 3>& a, const array<int, 3>& b) { return a[2] < b[2]; });
    int dry = n;
    for (int i = 1; i <= n; i++) dry -= flooded[i];
    if (dry == 0) return n == 2 && !roads.empty() ? roads[0][2] : -1;
    vector<int> parent(n + 1), hang(n + 1, 0);
    iota(parent.begin(), parent.end(), 0);
    long long total = 0;
    int groups = dry;
    for (auto& r : roads) {
        int u = r[0], v = r[1];
        if (flooded[u] != flooded[v]) {  // viz: road
            int wet = flooded[u] ? u : v;
            if (!hang[wet]) hang[wet] = r[2];
        } else if (!flooded[u]) {
            int a = findRoot(parent, u), b = findRoot(parent, v);
            if (a != b) {
                parent[a] = b;
                total += r[2];
                groups--;
            }
        }
    }
    if (groups > 1) return -1;
    for (int i = 1; i <= n; i++) {
        if (!flooded[i]) continue;
        if (!hang[i]) return -1;
        total += hang[i];
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> flooded(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> flooded[i];
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    cout << floodPlan(n, flooded, roads) << '\n';
    return 0;
}
