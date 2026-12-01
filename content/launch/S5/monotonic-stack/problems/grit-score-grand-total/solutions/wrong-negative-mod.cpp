#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// Same method, but differences of values taken modulo MOD are reduced with % alone. In C++ the
// result of % keeps the sign of the left side, so a difference like Q[R+1] - Q[i+1] can stay
// negative, and the printed total can be negative or wrong.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto& v : a) cin >> v;
    vector<long long> P(n + 1, 0), Q(n + 2, 0);
    for (int k = 0; k < n; k++) P[k + 1] = (P[k] + a[k]) % MOD;
    for (int k = 0; k <= n; k++) Q[k + 1] = (Q[k] + P[k]) % MOD;
    vector<int> left(n), right(n), st;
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
        long long plus = (Q[R + 1] - Q[i + 1]) % MOD;
        long long minus = (Q[i + 1] - Q[L + 1]) % MOD;
        long long share = ((long long)(i - L) * plus % MOD - (long long)(R - i) * minus % MOD) % MOD;
        total = (total + a[i] * share) % MOD;
    }
    cout << total << '\n';
    return 0;
}
