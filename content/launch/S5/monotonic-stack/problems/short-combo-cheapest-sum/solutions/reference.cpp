#include <bits/stdc++.h>
using namespace std;

// Number of (x, y) with 1 <= x <= a, 1 <= y <= b and x + y - 1 <= W:
// x is how far the combo reaches left (counting the dish), y how far it reaches right.
long long pairsWithin(long long a, long long b, long long W) {
    long long A = min(a, W);
    long long c = max(0LL, min(W - b + 1, A));  // for x <= c every y in 1..b fits
    long long full = c * b;
    long long lo = W - A + 1, hi = W - c;      // for x in c+1..A, y can be 1..W-x+1
    long long part = hi >= lo ? hi * (hi + 1) / 2 - (lo - 1) * lo / 2 : 0;
    return full + part;
}

// Each combo is owned by its LEFTMOST cheapest dish i: it starts after L (previous dish with price <= a[i])
// and ends before R (next dish with price < a[i]). Dish i owns the combos of length <= W among those.
long long shortComboTotal(const vector<int>& a, int W) {
    int n = a.size();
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
        long long ways = pairsWithin(i - left[i], right[i] - i, W);  // viz: ways
        total += ways * a[i];
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, W;
    cin >> n >> W;
    vector<int> a(n);
    for (auto& v : a) cin >> v;
    cout << shortComboTotal(a, W) << '\n';
    return 0;
}
