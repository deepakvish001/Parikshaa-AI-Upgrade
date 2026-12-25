#include <bits/stdc++.h>
using namespace std;

static long long low_[1 << 18], add_[1 << 18];
static void change(int x, int l, int r, int lo, int hi, long long v) {
    if (hi < l || r < lo) return;
    if (lo <= l && r <= hi) {
        low_[x] += v;
        add_[x] += v;
        return;
    }
    int m = (l + r) / 2;
    change(2 * x, l, m, lo, hi, v);
    change(2 * x + 1, m + 1, r, lo, hi, v);
    low_[x] = min(low_[2 * x], low_[2 * x + 1]) + add_[x];
}
static void put(int x, int l, int r, int at, long long v) {
    if (l == r) {
        low_[x] = v;
        return;
    }
    int m = (l + r) / 2;
    if (at <= m) put(2 * x, l, m, at, v - add_[x]);
    else put(2 * x + 1, m + 1, r, at, v - add_[x]);
    low_[x] = min(low_[2 * x], low_[2 * x + 1]) + add_[x];
}
static long long ask(int x, int l, int r, int lo, int hi) {
    if (hi < l || r < lo) return 2000000000000000000LL;
    if (lo <= l && r <= hi) return low_[x];
    int m = (l + r) / 2;
    return min(ask(2 * x, l, m, lo, hi), ask(2 * x + 1, m + 1, r, lo, hi)) + add_[x];
}
long long minCharge(int n, int L, int R, const vector<int>& a) {
    const long long huge = 1000000000000000000LL;
    for (int i = 0; i < (1 << 18); i++) {
        low_[i] = huge;
        add_[i] = 0;
    }
    vector<long long> dp(n + 1, huge);
    vector<int> st;
    dp[0] = 0;
    for (int i = 1; i <= n; i++) {
        int v = a[i - 1];
        while (!st.empty() && a[st.back() - 1] <= v) {
            int k = st.back();
            st.pop_back();
            change(1, 0, n, st.empty() ? 0 : st.back(), k - 1, v - a[k - 1]);
        }
        st.push_back(i);
        int j = i - L;
        if (j >= 0 && dp[j] < huge) {
            int top = a[*upper_bound(st.begin(), st.end(), j) - 1];
            put(1, 0, n, j, dp[j] + top);
        }
        if (i >= L) {
            long long value = ask(1, 0, n, max(0, i - R), i - L);
            if (value < huge / 2) dp[i] = value;  // viz: day
        }
    }
    return dp[n] < huge ? dp[n] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L, R;
    cin >> n >> L >> R;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << minCharge(n, L, R, a) << '\n';
    return 0;
}
