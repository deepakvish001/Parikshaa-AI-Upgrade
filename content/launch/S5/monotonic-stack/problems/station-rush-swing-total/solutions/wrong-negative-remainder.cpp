#include <bits/stdc++.h>
using namespace std;

// Wrong: both sums are reduced modulo 10^9 + 7, and then subtracted without adding MOD back.
// In C++ % keeps the sign, so when the reduced sum of minimums is the bigger one, a negative
// number is printed.
int main() {
    const long long MOD = 1000000007LL;
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long sums[2] = {0, 0};
    for (int kind = 0; kind < 2; kind++) {
        vector<int> st;
        for (int i = 0; i <= n; i++) {
            while (!st.empty() && (i == n || (kind == 0 ? a[st.back()] <= a[i] : a[st.back()] >= a[i]))) {
                int t = st.back();
                st.pop_back();
                int p = st.empty() ? -1 : st.back();
                long long count = 1LL * (t - p) * (i - t) % MOD;
                sums[kind] = (sums[kind] + a[t] % MOD * count) % MOD;
            }
            st.push_back(i);
        }
    }
    cout << (sums[0] - sums[1]) % MOD << '\n';
    return 0;
}
