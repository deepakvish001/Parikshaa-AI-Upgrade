#include <bits/stdc++.h>
using namespace std;

struct Window {
    vector<int> prv, nxt;
    int left = 1, right = 0;
    long long cost = 0;
    void move(int l, int r) {
        while (left > l) { left--; if (nxt[left] <= right) cost += nxt[left] - left; }
        while (right < r) { right++; if (prv[right] >= left) cost += right - prv[right]; }
        while (left < l) { if (nxt[left] <= right) cost -= nxt[left] - left; left++; }
        while (right > r) { if (prv[right] >= left) cost -= right - prv[right]; right--; }
    }
};
static void fill_layer(Window& w, const vector<long long>& old, vector<long long>& now, int lo, int hi, int first, int last) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, at = first;
    long long best = 1000000000000000000LL;
    for (int j = first; j <= min(last, mid - 1); j++) {
        w.move(j + 1, mid);
        if (old[j] + w.cost < best) {
            best = old[j] + w.cost;
            at = j;
        }
    }
    now[mid] = best;  // viz: cell
    fill_layer(w, old, now, lo, mid - 1, first, at);
    fill_layer(w, old, now, mid + 1, hi, at, last);
}
long long minRent(int n, int k, const vector<int>& col) {
    Window w;
    w.prv.assign(n + 2, 0);
    w.nxt.assign(n + 2, n + 1);
    vector<int> seen(n + 1, 0);
    vector<long long> old(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        int p = seen[col[i - 1]];
        w.prv[i] = p;
        if (p) w.nxt[p] = i;
        seen[col[i - 1]] = i;
        old[i] = old[i - 1] + (p ? i - p : 0);
    }
    for (int day = 2; day <= k; day++) {
        vector<long long> now(n + 1, 1000000000000000000LL);
        fill_layer(w, old, now, day, n, day - 1, n - 1);
        old = now;
    }
    return old[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> col(n);
    for (int& x : col) cin >> x;
    cout << minRent(n, k, col) << '\n';
    return 0;
}
