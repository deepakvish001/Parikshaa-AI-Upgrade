#include <bits/stdc++.h>
using namespace std;

long long solveFee(int n, const vector<int>& c, const vector<int>& p, const vector<int>& w, long long fee, bool unit) {
    vector<long long> total(n + 1, 0), slot(2 * n + 2, 0);
    vector<int> start(n + 2, 0), filled(n + 1, 0);
    for (int i = 2; i <= n; i++) start[p[i] + 1]++;
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    for (int v = n; v >= 1; v--) {
        auto first = slot.begin() + start[v];
        int have = filled[v], limit = c[v];
        long long full = total[v], shorter;
        if (have >= limit) {
            sort(first, first + have, greater<long long>());
            shorter = full + accumulate(first, first + limit - 1, 0LL);
            full = shorter + first[limit - 1];
        } else {
            full += accumulate(first, first + have, 0LL);
            shorter = full;
        }
        if (v == 1) return full;
        int up = p[v];
        total[up] += full;
        long long gain = shorter + (unit ? 1 : w[v]) - fee - full;
        if (gain > 0) slot[start[up] + filled[up]++] = gain;
    }
    return 0;
}
// c, p, w are indexed from 1; p[i] and w[i] are for i = 2..n. Return the best gain or -1.
long long bestFlow(int n, int k, const vector<int>& c, const vector<int>& p, const vector<int>& w) {
    if (k > solveFee(n, c, p, w, 0, true)) return -1;
    long long low = -(n * 10000LL + 1), high = 10001;
    while (low < high) {
        long long mid = low + (high - low) / 2;
        long long count = solveFee(n, c, p, w, mid, false) - solveFee(n, c, p, w, mid + 1, false);  // viz: fee
        if (count <= k) high = mid;
        else low = mid + 1;
    }
    return solveFee(n, c, p, w, low, false) + low * k;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> c(n + 1, 0), p(n + 1, 0), w(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> c[i];
    for (int i = 2; i <= n; i++) cin >> p[i] >> w[i];
    cout << bestFlow(n, k, c, p, w) << '\n';
    return 0;
}
