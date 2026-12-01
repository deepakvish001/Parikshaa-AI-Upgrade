#include <bits/stdc++.h>
using namespace std;

// Stops at an equal day on BOTH sides, so a stretch with two equal busiest days
// belongs to none of them and is never counted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, lo, hi;
    cin >> n >> lo >> hi;
    vector<int> f(n), left(n), right(n), st;
    for (auto& v : f) cin >> v;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && f[st.back()] < f[i]) st.pop_back();
        left[i] = st.empty() ? -1 : st.back();
        st.push_back(i);
    }
    st.clear();
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && f[st.back()] < f[i]) st.pop_back();
        right[i] = st.empty() ? n : st.back();
        st.push_back(i);
    }
    long long cnt = 0, total = 0;
    for (int i = 0; i < n; i++) {
        if (lo <= f[i] && f[i] <= hi) {
            long long ways = (long long)(i - left[i]) * (right[i] - i);
            cnt += ways;
            total += ways * f[i];
        }
    }
    cout << cnt << ' ' << total << '\n';
    return 0;
}
