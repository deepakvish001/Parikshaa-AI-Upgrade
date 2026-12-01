#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// Sum over all stretches a[l..r] of (max - min), modulo 10^9 + 7.
// = (sum of the maximums of all stretches) - (sum of the minimums of all stretches).
// Each element adds a[t] * (t - p) * (i - t): it is the max (or min) of every stretch that
// starts after p and ends before i. Ties: p stops at a strictly bigger (smaller) value, i at
// an equal or bigger (smaller) one, so a stretch with equal maximums belongs to the last of them.
long long totalSwing(const vector<long long>& a) {
    int n = a.size();
    vector<int> st;
    long long sumMax = 0;  // kept modulo MOD
    for (int i = 0; i <= n; i++) {
        while (!st.empty() && (i == n || a[st.back()] <= a[i])) {
            int t = st.back();
            st.pop_back();
            int p = st.empty() ? -1 : st.back();
            long long count = 1LL * (t - p) * (i - t) % MOD;  // up to 2.5 * 10^9: needs 64 bits
            sumMax = (sumMax + a[t] % MOD * count) % MOD;  // viz: own_max
        }
        st.push_back(i);
    }
    st.clear();
    long long sumMin = 0;
    for (int i = 0; i <= n; i++) {
        while (!st.empty() && (i == n || a[st.back()] >= a[i])) {
            int t = st.back();
            st.pop_back();
            int p = st.empty() ? -1 : st.back();
            long long count = 1LL * (t - p) * (i - t) % MOD;
            sumMin = (sumMin + a[t] % MOD * count) % MOD;  // viz: own_min
        }
        st.push_back(i);
    }
    // Both sums are already reduced, so sumMax - sumMin can be negative: add MOD back.
    return ((sumMax - sumMin) % MOD + MOD) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << totalSwing(a) << '\n';
    return 0;
}
