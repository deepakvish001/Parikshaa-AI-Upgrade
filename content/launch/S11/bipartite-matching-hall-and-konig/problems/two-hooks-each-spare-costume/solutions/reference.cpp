#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

// a[i], b[i] are the costumes of actor i. Return {taken, spare} for every actor.
vector<pair<int, int>> dressActors(int n, const vector<int>& a, const vector<int>& b) {
    vector<int> parent(n + 1), sz(n + 1, 1), full(n + 1, 0);
    for (int i = 0; i <= n; i++) parent[i] = i;
    int spare = n;
    vector<pair<int, int>> out;
    for (size_t i = 0; i < a.size(); i++) {
        int p = root(parent, a[i]), q = root(parent, b[i]);
        int taken = 1;
        if (p == q) {
            if (full[p]) {
                taken = 0;
            } else {
                full[p] = 1;
                spare -= sz[p];
            }
        } else if (full[p] && full[q]) {
            taken = 0;
        } else {
            if (sz[p] < sz[q]) swap(p, q);
            if (full[p]) spare -= sz[q];
            else if (full[q]) spare -= sz[p];
            parent[q] = p;
            sz[p] += sz[q];
            full[p] = full[p] || full[q];
        }
        out.push_back({taken, spare});  // viz: actor
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    for (auto& r : dressActors(n, a, b)) cout << r.first << ' ' << r.second << '\n';
    return 0;
}
