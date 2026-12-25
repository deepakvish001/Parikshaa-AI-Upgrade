#include <bits/stdc++.h>
using namespace std;

int countStrips(int n, int D, const vector<int>& a) {
    const long long MOD = 1000000007;
    vector<long long> values(a.begin(), a.end());
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int m = values.size();
    vector<long long> tree(m + 1, 0), current(m, 0);
    auto prefix = [&](int i) {
        long long s = 0;
        for (; i > 0; i -= i & -i) s += tree[i];
        return s;
    };
    long long total = 0;
    for (long long x : a) {
        int p = lower_bound(values.begin(), values.end(), x) - values.begin();
        int lo = upper_bound(values.begin(), values.end(), x - D) - values.begin();
        int hi = lower_bound(values.begin(), values.end(), x + D) - values.begin();
        long long near = hi > lo ? prefix(hi) - prefix(lo) : 0;
        long long fresh = ((1 + total - near) % MOD + MOD) % MOD;  // viz: fresh
        long long change = (fresh - current[p] + MOD) % MOD;
        current[p] = fresh;
        total = (total + change) % MOD;
        for (int i = p + 1; i <= m; i += i & -i) tree[i] += change;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, D;
    cin >> n >> D;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countStrips(n, D, a) << '\n';
    return 0;
}
