#include <bits/stdc++.h>
using namespace std;

// For every day d, the first later day j with a[j] > a[d] + c; the answer is j - d, or -1.
vector<int> daysToDanger(const vector<int>& a, int c) {
    int n = (int)a.size();
    vector<int> ans(n, -1);
    // st is a stack of days. Going from the right, after day d is pushed, st holds the chain
    // d, (next strictly higher day after d), ..., so the levels strictly fall from st[0] to the top.
    vector<int> st;
    for (int d = n - 1; d >= 0; d--) {
        long long limit = (long long)a[d] + c;
        // st is the chain of day d + 1: binary search for the chain day closest to the top
        // whose level is above limit ("level > limit" holds for st[0..p]).
        int lo = 0, hi = (int)st.size() - 1, best = -1;
        while (lo <= hi) {
            int mid = (lo + hi) / 2;
            if (a[st[mid]] > limit) {
                best = mid;  // a candidate; look nearer the top for a closer one
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        int wait = best >= 0 ? st[best] - d : -1;  // viz: ask
        ans[d] = wait;
        // Day d hides every later day that is not higher than it.
        while (!st.empty() && a[st.back()] <= a[d]) st.pop_back();
        st.push_back(d);  // viz: push
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    vector<int> ans = daysToDanger(a, c);
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(ans[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
