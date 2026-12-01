#include <bits/stdc++.h>
using namespace std;

// Pops a start only when the end is strictly higher, so an end at the same altitude as the start
// never counts, though the statement says "at least as high".
int widestClimb(const vector<int>& a) {
    int n = a.size();
    vector<int> st;
    for (int i = 0; i < n; i++)
        if (st.empty() || a[i] < a[st.back()]) st.push_back(i);
    int best = 0;
    for (int j = n - 1; j >= 0; j--) {
        while (!st.empty() && a[st.back()] < a[j]) {
            best = max(best, j - st.back());
            st.pop_back();
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (auto& v : a) cin >> v;
        cout << widestClimb(a) << '\n';
    }
    return 0;
}
