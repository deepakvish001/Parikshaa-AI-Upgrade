#include <bits/stdc++.h>
using namespace std;

int maxPairs(int n, const vector<int>& a) {
    int size = 1;
    while (size < n) size *= 2;
    vector<int> top(2 * size, -1000000000), add(2 * size, 0);
    auto pull = [&](int node) {
        for (node >>= 1; node; node >>= 1) top[node] = std::max(top[2 * node], top[2 * node + 1]) + add[node];
    };
    auto rangeAdd = [&](int lo, int hi, int delta) {
        int l = lo + size, r = hi + size;
        int first = l, last = r - 1;
        for (; l < r; l >>= 1, r >>= 1) {
            if (l & 1) { top[l] += delta; add[l] += delta; l++; }
            if (r & 1) { --r; top[r] += delta; add[r] += delta; }
        }
        pull(first);
        pull(last);
    };
    vector<vector<int>> places(n + 1, vector<int>(1, 0));
    int best = 0;
    for (int i = 1; i <= n; i++) {
        top[size + i - 1] = best;
        pull(size + i - 1);
        vector<int>& seen = places[a[i - 1]];
        int k = seen.size();
        if (k > 1) rangeAdd(seen[k - 2], seen[k - 1] + 1, 1);
        if (k > 2) rangeAdd(seen[k - 3], seen[k - 2], -1);
        seen.push_back(i);
        best = top[1];  // viz: take
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << maxPairs(n, a) << '\n';
    return 0;
}
