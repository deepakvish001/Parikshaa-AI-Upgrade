#include <bits/stdc++.h>
using namespace std;

static void layer(int lo, int hi, int left, int right, const vector<long long>& total, const vector<long long>& best, vector<long long>& now) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, cut = left;
    long long value = LLONG_MAX;
    for (int i = left; i <= right && i <= mid; i++) {
        long long c = best[i] + (long long)(mid - i) * (total[mid] - total[i]);
        if (c < value) value = c, cut = i;
    }
    now[mid] = value;  // viz: cut
    layer(lo, mid - 1, left, cut, total, best, now);
    layer(mid + 1, hi, cut, right, total, best, now);
}
// Return the smallest total fine.
long long leastFine(int n, int k, vector<int> fine) {
    sort(fine.begin(), fine.end());
    vector<long long> total(n + 1, 0), best(n + 1, 0), now(n + 1, 0);
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + fine[i];
    for (int j = 0; j <= n; j++) best[j] = (long long)j * total[j];
    for (int used = 2; used <= k; used++) {
        layer(0, n, 0, n, total, best, now);
        best = now;
    }
    return best[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> fine(n);
    for (int& x : fine) cin >> x;
    cout << leastFine(n, k, fine) << '\n';
    return 0;
}
