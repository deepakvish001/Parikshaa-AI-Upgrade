#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& parent, int v) {
    while (parent[v] != v) {
        parent[v] = parent[parent[v]];
        v = parent[v];
    }
    return v;
}
// Umbrella i goes to shelf a[i] or b[i]. Return the number of ways modulo 1000000007.
long long countPlacings(int m, const vector<int>& a, const vector<int>& b) {
    vector<int> parent(m + 1), shelves(m + 1, 1), items(m + 1, 0), selfed(m + 1, 0);
    for (int v = 0; v <= m; v++) parent[v] = v;
    for (size_t i = 0; i < a.size(); i++) {
        int x = root(parent, a[i]), y = root(parent, b[i]);
        if (x != y) {
            if (shelves[x] < shelves[y]) swap(x, y);
            parent[y] = x;
            shelves[x] += shelves[y];
            items[x] += items[y];
            selfed[x] |= selfed[y];
        }
        items[x] += 1;  // viz: add
        if (a[i] == b[i]) selfed[x] = 1;
    }
    long long ways = 1;
    for (int v = 1; v <= m; v++) {
        if (root(parent, v) != v) continue;
        if (items[v] > shelves[v]) return 0;
        if (items[v] < shelves[v]) ways = ways * shelves[v] % 1000000007;
        else if (!selfed[v]) ways = ways * 2 % 1000000007;
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n;
    cin >> m >> n;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << countPlacings(m, a, b) << '\n';
    return 0;
}
