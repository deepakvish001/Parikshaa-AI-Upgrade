#include <bits/stdc++.h>
using namespace std;

struct Tree {
    vector<long long> best, add;
    void shift(int node, long long x) {
        best[node] += x;
        add[node] += x;
    }
    void change(int node, int lo, int hi, int l, int r, long long x, bool put) {
        if (l <= lo && hi <= r) {
            if (put) best[node] = x;
            else shift(node, x);
            return;
        }
        int mid = (lo + hi) / 2;
        if (add[node]) {
            shift(2 * node, add[node]);
            shift(2 * node + 1, add[node]);
            add[node] = 0;
        }
        if (l <= mid) change(2 * node, lo, mid, l, r, x, put);
        if (r > mid) change(2 * node + 1, mid + 1, hi, l, r, x, put);
        best[node] = std::max(best[2 * node], best[2 * node + 1]);
    }
    long long top(int node, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) return best[node];
        int mid = (lo + hi) / 2;
        long long res = LLONG_MIN / 4;
        if (l <= mid) res = top(2 * node, lo, mid, l, r);
        if (r > mid) res = std::max(res, top(2 * node + 1, mid + 1, hi, l, r));
        return res + add[node];
    }
};

// meter[0..n-1] are the slips in order. Return the largest total.
long long bestScore(int n, int limit, long long fee, const vector<int>& meter) {
    Tree t;
    t.best.assign(4 * n, LLONG_MIN / 4);
    t.add.assign(4 * n, 0);
    vector<int> last(n + 1, 0), before(n + 1, 0);
    vector<long long> dp(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        int m = meter[i - 1], near = last[m], far = before[m];
        t.change(1, 0, n - 1, i - 1, i - 1, dp[i - 1], true);
        t.change(1, 0, n - 1, near, i - 1, 1, false);
        if (near) t.change(1, 0, n - 1, far, near - 1, -1, false);
        dp[i] = t.top(1, 0, n - 1, std::max(0, i - limit), i - 1) - fee;  // viz: slip
        before[m] = near;
        last[m] = i;
    }
    return dp[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, limit;
    long long fee;
    cin >> n >> limit >> fee;
    vector<int> meter(n);
    for (int& v : meter) cin >> v;
    cout << bestScore(n, limit, fee, meter) << '\n';
    return 0;
}
