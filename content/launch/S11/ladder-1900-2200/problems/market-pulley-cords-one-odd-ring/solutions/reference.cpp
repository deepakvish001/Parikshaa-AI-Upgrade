#include <bits/stdc++.h>
using namespace std;

// cord i joins u[i] and v[i] and earns w[i]. Return the largest total earning.
long long bestCords(int n, const vector<int>& u, const vector<int>& v, const vector<int>& w) {
    vector<int> parent(n + 1), colour(n + 1, 0), size(n + 1, 1), ring(n + 1, 0), order(u.size());
    iota(parent.begin(), parent.end(), 0);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int i, int j) { return w[i] > w[j]; });
    auto root = [&](int x, int& side) {
        side = 0;
        while (parent[x] != x) {
            side ^= colour[x];
            x = parent[x];
        }
        return x;
    };
    long long total = 0;
    for (int i : order) {
        int pa, pb;
        int a = root(u[i], pa), b = root(v[i], pb);
        if (a == b) {
            if (ring[a] || pa != pb) continue;  // viz: skip
            ring[a] = 1;
        } else {
            if (ring[a] && ring[b]) continue;
            if (size[a] < size[b]) swap(a, b);
            parent[b] = a;
            colour[b] = pa ^ pb ^ 1;
            size[a] += size[b];
            ring[a] |= ring[b];
        }
        total += w[i];  // viz: take
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m), w(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> w[i];
    cout << bestCords(n, u, v, w) << '\n';
    return 0;
}
