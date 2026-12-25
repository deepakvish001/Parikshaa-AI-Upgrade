#include <bits/stdc++.h>
using namespace std;

long long countBundles(const vector<int>& x, const vector<int>& y, int K, int P, int Q) {
    int n = x.size();
    vector<int> a(n + 1, 0), b(n + 1, 0);
    for (int i = 0; i < n; i++) {
        a[i + 1] = a[i] + x[i] - P;
        b[i + 1] = b[i] + y[i] - Q;
    }
    vector<int> vals = b;
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    int top = vals.size();
    vector<int> rk(n + 1);
    for (int i = 0; i <= n; i++) rk[i] = lower_bound(vals.begin(), vals.end(), b[i]) - vals.begin() + 1;
    vector<int> key, spot;
    for (int r = K; r <= n; r++) {
        key.push_back(2 * a[r - K] + 2);
        spot.push_back(rk[r - K]);
        key.push_back(2 * a[r] + 1);
        spot.push_back(rk[r]);
    }
    int m = key.size();
    vector<int> tree(top + 1, 0), order(m), merged(m), used;
    for (int i = 0; i < m; i++) order[i] = i;
    long long total = 0;
    for (int width = 1; width < m; width *= 2) {
        for (int lo = 0; lo + width < m; lo += 2 * width) {
            int mid = lo + width, hi = min(lo + 2 * width, m);
            int i = lo, out = lo;
            used.clear();
            for (int q = mid; q < hi; q++) {
                int j = order[q];
                while (i < mid && key[order[i]] < key[j]) {
                    int t = order[i++];
                    merged[out++] = t;
                    if (key[t] & 1) continue;
                    used.push_back(spot[t]);
                    for (int k = spot[t]; k <= top; k += k & -k) tree[k]++;
                }
                merged[out++] = j;
                if (!(key[j] & 1)) continue;
                long long s = 0;
                for (int k = spot[j]; k > 0; k &= k - 1) s += tree[k];
                total += s;  // viz: ask
            }
            for (int c : used)
                for (int k = c; k <= top && tree[k]; k += k & -k) tree[k] = 0;
            while (i < mid) merged[out++] = order[i++];
            copy(merged.begin() + lo, merged.begin() + hi, order.begin() + lo);
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, K, P, Q;
    cin >> n >> K >> P >> Q;
    vector<int> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << countBundles(x, y, K, P, Q) << '\n';
    return 0;
}
