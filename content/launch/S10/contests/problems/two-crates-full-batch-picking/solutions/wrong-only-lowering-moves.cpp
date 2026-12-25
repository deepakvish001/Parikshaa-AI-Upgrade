#include <bits/stdc++.h>
using namespace std;

struct Answer {
    long long count, shelf, m;
};

// a[i], b[i] are the crates of shelf i + 1. Return {count, shelf, m}, or {0, 0, 0}.
Answer winningMoves(int n, long long k, const vector<long long>& a, const vector<long long>& b) {
    vector<long long> value(n), base(n), top(n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long big = max(a[i], b[i]), small = min(a[i], b[i]);
        vector<long long> chain;
        while (small) {
            chain.push_back(big / small);
            long long rest = big % small;
            big = small;
            small = rest;
        }
        long long v = 0, h = 0;
        for (int j = (int)chain.size() - 1; j >= 0; j--) {
            h = v;
            long long r = chain[j] % (k + 1);
            v = r == 0 ? h : (r <= h ? r - 1 : r);  // viz: level
        }
        value[i] = v, base[i] = h, top[i] = chain[0];
        total ^= v;
    }
    Answer out = {0, 0, 0};
    if (total == 0) return out;
    for (int i = 0; i < n; i++) {
        long long want = value[i] ^ total, q = top[i];
        if (want > k || want > value[i]) continue;
        long long place = want == base[i] ? 0 : (want < base[i] ? want + 1 : want);
        if (place >= q) continue;
        long long j = q - 1 - (q - 1 - place) % (k + 1);
        if (q - j > k) continue;
        if (out.count == 0) out.shelf = i + 1, out.m = q - j;
        out.count++;
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    Answer r = winningMoves(n, k, a, b);
    cout << r.count << ' ' << r.shelf << ' ' << r.m << '\n';
    return 0;
}
