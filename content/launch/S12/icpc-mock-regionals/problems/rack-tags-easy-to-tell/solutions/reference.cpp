#include <bits/stdc++.h>
using namespace std;

// a has n tags; order k asks about positions l[k]..r[k] (from 1).
vector<int> clearTags(int n, int q, int d, const vector<int>& a, const vector<int>& l, const vector<int>& r) {
    const int size = 1 << 17;
    auto nearest = [&](bool backwards) {
        vector<int> tree(2 * size, 0), found(n, 0);
        for (int step = 1; step <= n; step++) {
            int i = backwards ? n - step : step - 1;
            int lo = max(1, a[i] - d) + size, hi = min(size - 1, a[i] + d) + 1 + size, best = 0;
            while (lo < hi) {
                if (lo & 1) best = max(best, tree[lo++]);
                if (hi & 1) best = max(best, tree[--hi]);
                lo >>= 1;
                hi >>= 1;
            }
            found[i] = best;
            for (int node = a[i] + size; node > 0; node >>= 1) tree[node] = step;
        }
        return found;
    };
    vector<int> left = nearest(false), right = nearest(true);
    vector<vector<array<int, 3>>> events(n + 2);
    for (int i = 1; i <= n; i++) {
        int low = left[i - 1];
        int high = right[i - 1] ? n + 1 - right[i - 1] : n + 1;
        events[low + 1].push_back({i, high, 1});  // viz: box
        events[i + 1].push_back({i, high, -1});
    }
    vector<vector<int>> asked(n + 1);
    for (int k = 0; k < q; k++) asked[l[k]].push_back(k);
    vector<int> fenwick(n + 2, 0), out(q, 0);
    for (int start = 1; start <= n; start++) {
        for (auto [first, stop, sign] : events[start]) {
            for (int p = first; p <= n; p += p & -p) fenwick[p] += sign;
            for (int p = stop; p <= n; p += p & -p) fenwick[p] -= sign;
        }
        for (int k : asked[start]) {
            int total = 0;
            for (int p = r[k]; p > 0; p -= p & -p) total += fenwick[p];
            out[k] = total;  // viz: ask
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, d;
    cin >> n >> q >> d;
    vector<int> a(n), l(q), r(q);
    for (int& x : a) cin >> x;
    for (int k = 0; k < q; k++) cin >> l[k] >> r[k];
    for (int x : clearTags(n, q, d, a, l, r)) cout << x << ' ';
    cout << '\n';
    return 0;
}
