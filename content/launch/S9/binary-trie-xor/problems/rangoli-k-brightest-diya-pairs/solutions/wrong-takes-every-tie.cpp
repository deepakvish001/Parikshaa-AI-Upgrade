#include <bits/stdc++.h>
using namespace std;

// every code in s..e-1 can pair with every code in l..r-1
struct Block {
    int s, e, l, r;
};

long long brightestPairs(int n, int k, vector<int> a) {
    sort(a.begin(), a.end());
    vector<vector<int>> ones(30, vector<int>(n + 1, 0));
    for (int j = 0; j < 30; j++)
        for (int i = 0; i < n; i++) ones[j][i + 1] = ones[j][i] + ((a[i] >> j) & 1);
    vector<Block> blocks = {{0, n, 0, n}}, diff, same;
    long long need = 2LL * k, total = 0;
    int fixed_ = 0;
    for (int b = 29; b >= 0; b--) {
        const vector<int>& bits = ones[b];
        diff.clear();
        same.clear();
        for (const Block& p : blocks) {
            int m = p.e - (bits[p.e] - bits[p.s]);
            int w = p.r - (bits[p.r] - bits[p.l]);
            if (p.s < m) {
                if (w < p.r) diff.push_back({p.s, m, w, p.r});
                if (p.l < w) same.push_back({p.s, m, p.l, w});
            }
            if (m < p.e) {
                if (p.l < w) diff.push_back({m, p.e, p.l, w});
                if (w < p.r) same.push_back({m, p.e, w, p.r});
            }
        }
        long long count_ = 0;
        for (const Block& p : diff) count_ += (long long)(p.e - p.s) * (p.r - p.l);  // viz: count
        if (count_ >= need) {
            fixed_ |= 1 << b;  // viz: one
            blocks.swap(diff);
        } else {
            need -= count_;
            total += count_ * (fixed_ | (1 << b));  // viz: zero
            for (int j = 0; j < b; j++) {
                const vector<int>& q = ones[j];
                long long c = 0;
                for (const Block& p : diff) {
                    long long x = q[p.e] - q[p.s];
                    long long y = q[p.r] - q[p.l];
                    c += x * (p.r - p.l - y) + (p.e - p.s - x) * y;
                }
                total += c << j;
            }
            blocks.swap(same);
        }
    }
    for (const Block& p : blocks) total += (long long)(p.e - p.s) * (p.r - p.l) * fixed_;
    return total / 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << brightestPairs(n, k, a) << '\n';
    return 0;
}
