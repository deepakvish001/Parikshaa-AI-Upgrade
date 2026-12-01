#include <bits/stdc++.h>
using namespace std;

// Binary searches the right stack, but keeps the candidate nearest the BOTTOM (the farthest,
// highest day above the limit) instead of the one nearest the top, so it reports a later day.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<int> a(n), ans(n, -1), st;
    for (auto& x : a) cin >> x;
    for (int d = n - 1; d >= 0; d--) {
        long long limit = (long long)a[d] + c;
        if (!st.empty() && a[st[0]] > limit) ans[d] = st[0] - d;
        while (!st.empty() && a[st.back()] <= a[d]) st.pop_back();
        st.push_back(d);
    }
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(ans[i]);
    }
    cout << out << '\n';
    return 0;
}
