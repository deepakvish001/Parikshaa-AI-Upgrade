#include <bits/stdc++.h>
using namespace std;

long long pairsWithin(long long a, long long b, long long W) {
    long long A = min(a, W);
    long long c = max(0LL, min(W - b + 1, A));
    long long lo = W - A + 1, hi = W - c;
    return c * b + (hi >= lo ? hi * (hi + 1) / 2 - (lo - 1) * lo / 2 : 0);
}

// Walks through equal prices on BOTH sides, so a combo with two equal cheapest dishes is counted for both.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, W;
    cin >> n >> W;
    vector<int> a(n), left(n), right(n), st;
    for (auto& v : a) cin >> v;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[st.back()] >= a[i]) st.pop_back();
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
    for (int i = 0; i < n; i++) total += pairsWithin(i - left[i], right[i] - i, W) * a[i];
    cout << total << '\n';
    return 0;
}
