#include <bits/stdc++.h>
using namespace std;

// Each stretch is counted at its LEFTMOST busiest day. For day i that is every stretch that starts after
// left[i] (the previous day with footfall >= f[i]) and ends before right[i] (the next day with footfall > f[i]).
// The count reaches 5 * 10^9 and the total 5 * 10^15: long long.
pair<long long, long long> steadyStretches(const vector<int>& f, int lo, int hi) {
    int n = f.size();
    vector<int> left(n), right(n), st;
    st.reserve(n);
    for (int i = 0; i < n; i++) {
        while (!st.empty() && f[st.back()] < f[i]) st.pop_back();
        left[i] = st.empty() ? -1 : st.back();
        st.push_back(i);
    }
    st.clear();
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && f[st.back()] <= f[i]) st.pop_back();
        right[i] = st.empty() ? n : st.back();
        st.push_back(i);
    }
    long long cnt = 0, total = 0;
    for (int i = 0; i < n; i++) {
        long long ways = (long long)(i - left[i]) * (right[i] - i);  // viz: ways
        if (lo <= f[i] && f[i] <= hi) {
            cnt += ways;
            total += ways * f[i];
        }
    }
    return {cnt, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, lo, hi;
    cin >> n >> lo >> hi;
    vector<int> f(n);
    for (auto& v : f) cin >> v;
    auto res = steadyStretches(f, lo, hi);
    cout << res.first << ' ' << res.second << '\n';
    return 0;
}
