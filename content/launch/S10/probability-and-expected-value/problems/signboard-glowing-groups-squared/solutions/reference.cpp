#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

struct State {
    long long w, s, q;
};

long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

int expectedBill(const vector<int>& a, const vector<pair<int, int>>& wires) {
    int n = a.size();
    vector<vector<int>> near(n);
    for (auto [u, v] : wires) {
        near[u - 1].push_back(v - 1);
        near[v - 1].push_back(u - 1);
    }
    vector<int> parent(n, -1), order = {0};
    for (int i = 0; i < n; i++) {
        int v = order[i];
        for (int u : near[v])
            if (u != parent[v]) parent[u] = v, order.push_back(u);
    }
    long long hundred = power(100, M - 2);
    vector<State> off(n), on(n);
    for (int i = 0; i < n; i++) {
        long long p = a[i] * hundred % M;
        off[i] = {(1 - p + M) % M, 0, 0};
        on[i] = {p, p, p};  // viz: bulb
    }
    for (int i = n - 1; i > 0; i--) {
        int c = order[i], v = parent[c];
        State x = off[c], y = on[c];
        for (int joined = 0; joined < 2; joined++) {
            State& t = joined ? on[v] : off[v];
            long long W = (x.w + y.w) % M;
            long long S = (x.s + y.s - joined * y.w + M) % M;
            long long Q = (x.q + y.q - joined * ((2 * y.s - y.w + M) % M) + M) % M;
            t = {t.w * W % M, (t.s * W + t.w * S) % M, (t.q * W + 2 * t.s % M * S + t.w * Q) % M};  // viz: join
        }
    }
    return (int)((off[0].q + on[0].q) % M);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<pair<int, int>> wires(n - 1);
    for (auto& [u, v] : wires) cin >> u >> v;
    cout << expectedBill(a, wires) << '\n';
    return 0;
}
