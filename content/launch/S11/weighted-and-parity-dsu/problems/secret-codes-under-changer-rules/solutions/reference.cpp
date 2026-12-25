#include <bits/stdc++.h>
using namespace std;

struct CodeGroups {
    long long p;
    vector<int> parent;
    vector<long long> mulBy, addBy;
    int find(int x, long long& a, long long& b) {
        a = 1;
        b = 0;
        while (parent[x] != x) {
            b = (a * addBy[x] + b) % p;
            a = a * mulBy[x] % p;
            x = parent[x];
        }
        return x;
    }
    long long inverseOf(long long x) {
        long long r = 1, e = p - 2;
        for (; e; e >>= 1, x = x * x % p)
            if (e & 1) r = r * x % p;
        return r;
    }
};
// notes holds {1, a, b, r, s} or {2, a, 0, 0, 0}. Return one number per note, then the number of ways.
vector<long long> coinCodes(int n, long long p, const vector<array<int, 5>>& notes) {
    CodeGroups g{p, vector<int>(n + 1), vector<long long>(n + 1, 1), vector<long long>(n + 1, 0)};
    iota(g.parent.begin(), g.parent.end(), 0);
    vector<int> size_(n + 1, 1);
    vector<long long> pin(n + 1, -1), out;
    for (const auto& note : notes) {
        int u = note[1], v = note[2];
        long long r = note[3], s = note[4];
        if (note[0] == 2) {
            long long a, b;
            int root = g.find(u, a, b);
            out.push_back(pin[root] < 0 ? -1 : (a * pin[root] + b) % p);  // viz: ask
            continue;
        }
        long long au, bu, av, bv;
        int ru = g.find(u, au, bu);
        int rv = g.find(v, av, bv);
        if (ru == rv) {
            long long k = ((av - r * au) % p + p) % p;
            long long c = ((r * bu + s - bv) % p + p) % p;
            bool ok = k != 0 || c == 0;
            if (k) {
                long long x = c * g.inverseOf(k) % p;
                ok = pin[ru] < 0 || pin[ru] == x;
                if (ok) pin[ru] = x;
            }
            out.push_back(ok ? 1 : 0);  // viz: loop
            continue;
        }
        long long back = g.inverseOf(av);
        long long m = back * r % p * au % p;
        long long h = back * (((r * bu + s - bv) % p + p) % p) % p;
        if (pin[ru] >= 0 && pin[rv] >= 0 && (m * pin[ru] + h) % p != pin[rv]) {
            out.push_back(0);
            continue;
        }
        if (size_[ru] < size_[rv]) {
            m = g.inverseOf(m);
            h = (p - h * m % p) % p;
            swap(ru, rv);
        }
        g.parent[rv] = ru;
        g.mulBy[rv] = m;
        g.addBy[rv] = h;
        size_[ru] += size_[rv];
        if (pin[ru] < 0 && pin[rv] >= 0) pin[ru] = (pin[rv] - h + p) % p * g.inverseOf(m) % p;
        out.push_back(1);  // viz: join
    }
    int freeGroups = 0;
    for (int i = 1; i <= n; i++)
        if (g.parent[i] == i && pin[i] < 0) freeGroups++;
    long long ways = 1;
    for (int i = 0; i < freeGroups; i++) ways = ways * p % 1000000007;
    out.push_back(ways);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long p;
    cin >> n >> q >> p;
    vector<array<int, 5>> notes(q);
    for (auto& note : notes) {
        note = {0, 0, 0, 0, 0};
        cin >> note[0] >> note[1];
        if (note[0] == 1) cin >> note[2] >> note[3] >> note[4];
    }
    for (long long x : coinCodes(n, p, notes)) cout << x << '\n';
    return 0;
}
