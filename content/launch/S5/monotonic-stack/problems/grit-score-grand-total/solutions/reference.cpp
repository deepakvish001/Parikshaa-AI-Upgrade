#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// grit(l..r) = min(a[l..r]) * sum(a[l..r]). Each stretch is owned by its LEFTMOST minimum i:
// l in (L, i] with L = previous index with a <= a[i], r in [i, R) with R = next index with a < a[i].
// sum over those stretches of sum(a[l..r]) = (i - L) * (Q[R+1] - Q[i+1]) - (R - i) * (Q[i+1] - Q[L+1]),
// with P = prefix sums of a and Q = prefix sums of P, all modulo MOD (differences made non-negative).
long long totalGrit(const vector<int>& a) {
    int n = a.size();
    vector<long long> P(n + 1, 0), Q(n + 2, 0);
    for (int k = 0; k < n; k++) P[k + 1] = (P[k] + a[k]) % MOD;
    for (int k = 0; k <= n; k++) Q[k + 1] = (Q[k] + P[k]) % MOD;
    vector<int> left(n), right(n), st;
    st.reserve(n);
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[st.back()] > a[i]) st.pop_back();
        left[i] = st.empty() ? -1 : st.back();
        st.push_back(i);
    }
    st.clear();
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && a[st.back()] >= a[i]) st.pop_back();
        right[i] = st.empty() ? n : st.back();
        st.push_back(i);
    }
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int L = left[i], R = right[i];
        long long plus = (Q[R + 1] - Q[i + 1] + MOD) % MOD;
        long long minus = (Q[i + 1] - Q[L + 1] + MOD) % MOD;
        long long share = ((long long)(i - L) * plus % MOD - (long long)(R - i) * minus % MOD + MOD) % MOD;  // viz: share
        total = (total + a[i] % MOD * share) % MOD;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto& v : a) cin >> v;
    cout << totalGrit(a) << '\n';
    return 0;
}
