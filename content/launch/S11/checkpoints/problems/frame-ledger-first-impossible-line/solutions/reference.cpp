#include <bits/stdc++.h>
using namespace std;

struct Ledger {
    vector<int> par, sign, size;
    vector<long long> off;
    int find(int x) {
        if (par[x] == x) return x;
        int p = par[x], root = find(p);
        if (p != root) {
            off[x] += sign[x] * off[p];
            sign[x] *= sign[p];
            par[x] = root;
        }
        return root;
    }
};

int firstBadLine(int n, int m, const vector<array<long long, 3>>& lines) {
    const long long far = 4000000000000000LL;
    Ledger g{vector<int>(n + 1), vector<int>(n + 1, 1), vector<int>(n + 1, 1), vector<long long>(n + 1, 0)};
    vector<long long> low(n + 1, 0), high(n + 1, far);
    for (int i = 0; i <= n; i++) g.par[i] = i;
    for (int i = 0; i < m; i++) {
        int u = lines[i][0], v = lines[i][1];
        int ru = g.find(u), rv = g.find(v);
        long long a = g.sign[u], c = g.sign[v];
        long long rest = lines[i][2] - g.off[u] - g.off[v];  // viz: line
        if (ru == rv) {
            if (a + c == 0) {
                if (rest != 0) return i + 1;
            } else {
                if (rest % 2 != 0) return i + 1;
                long long z = rest / (a + c);
                if (z < low[ru] || z > high[ru]) return i + 1;
                low[ru] = high[ru] = z;  // viz: fix
            }
            continue;
        }
        long long s = -a * c, d = c * rest, lo, hi;
        if (s == 1) lo = low[rv] - d, hi = high[rv] - d;
        else lo = d - high[rv], hi = d - low[rv];
        lo = max(lo, low[ru]), hi = min(hi, high[ru]);
        if (lo > hi) return i + 1;
        if (g.size[ru] >= g.size[rv]) {
            g.par[rv] = ru, g.sign[rv] = s, g.off[rv] = d;
            low[ru] = lo, high[ru] = hi;  // viz: join
            g.size[ru] += g.size[rv];
        } else {
            g.par[ru] = rv, g.sign[ru] = s, g.off[ru] = -s * d;
            if (s == 1) low[rv] = lo + d, high[rv] = hi + d;
            else low[rv] = d - hi, high[rv] = d - lo;
            g.size[rv] += g.size[ru];
        }
    }
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<long long, 3>> lines(m);
    for (auto& row : lines) cin >> row[0] >> row[1] >> row[2];
    cout << firstBadLine(n, m, lines) << '\n';
    return 0;
}
