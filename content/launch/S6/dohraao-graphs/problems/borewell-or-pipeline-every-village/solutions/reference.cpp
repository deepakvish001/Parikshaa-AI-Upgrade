#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

long long cheapestWater(int n, const vector<int>& wells, const vector<array<int, 3>>& pipes) {
    vector<array<int, 3>> links;
    for (auto& p : pipes) links.push_back({p[2], p[0], p[1]});
    for (int i = 0; i < n; i++) links.push_back({wells[i], 0, i + 1});
    sort(links.begin(), links.end());
    vector<int> parent(n + 1);
    for (int i = 0; i <= n; i++) parent[i] = i;
    long long total = 0;
    for (auto& e : links) {
        int a = findRoot(parent, e[1]), b = findRoot(parent, e[2]);
        if (a != b) {
            parent[a] = b;
            total += e[0];  // viz: take
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> wells(n);
    for (int& x : wells) cin >> x;
    vector<array<int, 3>> pipes(m);
    for (auto& p : pipes) cin >> p[0] >> p[1] >> p[2];
    cout << cheapestWater(n, wells, pipes) << '\n';
    return 0;
}
