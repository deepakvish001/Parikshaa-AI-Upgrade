#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
static int findRoot(vector<int>& parent, vector<long long>& shift, int x, long long& s) {
    s = 0;
    while (parent[x] != x) { s += shift[x]; x = parent[x]; }
    return x;
}
static long long inverseOf(long long x) {
    long long r = 1, e = MOD - 2;
    x %= MOD;
    for (; e; e >>= 1, x = x * x % MOD)
        if (e & 1) r = r * x % MOD;
    return r;
}
// lo[i], hi[i] for coins 1..n (index 0 unused); reports holds {a, b, d}. Return one number per report, -1 if thrown away.
vector<long long> weightLists(const vector<long long>& lo, const vector<long long>& hi, const vector<array<int, 3>>& reports) {
    int n = (int)lo.size() - 1;
    vector<int> parent(n + 1), size_(n + 1, 1);
    iota(parent.begin(), parent.end(), 0);
    vector<long long> shift(n + 1, 0), low = lo, high = hi, out;
    long long total = 1;
    for (int i = 1; i <= n; i++) total = total * (hi[i] - lo[i] + 1) % MOD;
    for (const auto& report : reports) {
        long long pa, pb;
        int ra = findRoot(parent, shift, report[0], pa);
        int rb = findRoot(parent, shift, report[1], pb);
        if (ra == rb) {
            out.push_back(pb - pa == report[2] ? total : -1);  // viz: same
            continue;
        }
        long long w = pa + report[2] - pb;
        long long left = max(low[ra], low[rb] - w);
        long long right = min(high[ra], high[rb] - w);
        if (left > right) {
            out.push_back(-1);  // viz: empty
            continue;
        }
        total = total * ((right - left + 1) % MOD) % MOD * inverseOf(high[ra] - low[ra] + 1) % MOD;
        total = total * inverseOf(high[rb] - low[rb] + 1) % MOD;
        if (size_[ra] < size_[rb]) { swap(ra, rb); left += w; right += w; w = -w; }
        parent[rb] = ra;
        shift[rb] = w;
        size_[ra] += size_[rb];
        low[ra] = left;
        high[ra] = right;
        out.push_back(total);  // viz: join
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> lo(n + 1, 0), hi(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> lo[i] >> hi[i];
    vector<array<int, 3>> reports(q);
    for (auto& r : reports) cin >> r[0] >> r[1] >> r[2];
    for (long long x : weightLists(lo, hi, reports)) {
        if (x < 0) cout << "NO\n";
        else cout << x << '\n';
    }
    return 0;
}
