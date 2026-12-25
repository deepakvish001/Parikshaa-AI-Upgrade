#include <bits/stdc++.h>
using namespace std;

static int parentOf[30005], valueOf_[30005];

int root(int x) {
    if (parentOf[x] == x) return x;
    int r = root(parentOf[x]);
    if (parentOf[x] != r) {
        valueOf_[x] ^= valueOf_[parentOf[x]];
        parentOf[x] = r;
    }
    return r;
}

vector<int> closedFrames(int n, const vector<array<int, 3>>& rods, const vector<int>& asks) {
    for (int i = 0; i <= n; i++) parentOf[i] = i, valueOf_[i] = 0;
    vector<int> sz(n + 1, 1);
    int basis[30] = {0};
    int rank = 0, cycles = 0;
    for (const auto& rod : rods) {
        int u = rod[0], v = rod[1];
        int a = root(u), b = root(v);
        int mix = valueOf_[u] ^ valueOf_[v] ^ rod[2];
        if (a != b) {
            if (sz[a] > sz[b]) swap(a, b);
            parentOf[a] = b;
            valueOf_[a] = mix;  // viz: join
            sz[b] += sz[a];
            continue;
        }
        cycles++;  // viz: cycle
        while (mix) {
            int top = 31 - __builtin_clz(mix);
            if (!basis[top]) {
                basis[top] = mix;
                rank++;
                break;
            }
            mix ^= basis[top];
        }
    }
    long long ways = 1;
    for (int i = 0; i < cycles - rank; i++) ways = ways * 2 % 1000000007;
    vector<int> out;
    for (int t : asks) {
        while (t) {
            int top = 31 - __builtin_clz(t);
            if (!basis[top]) break;
            t ^= basis[top];
        }
        out.push_back(t ? 0 : (int)ways);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> rods(m);
    for (auto& r : rods) cin >> r[0] >> r[1] >> r[2];
    vector<int> asks(q);
    for (int& t : asks) cin >> t;
    for (int x : closedFrames(n, rods, asks)) cout << x << ' ';
    cout << '\n';
    return 0;
}
