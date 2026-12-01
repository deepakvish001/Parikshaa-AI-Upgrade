#include <bits/stdc++.h>
using namespace std;

// Bug: uses p[i] < p[j], an average strictly ABOVE the target. A stretch whose average is exactly
// the target is allowed by the statement but missed.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long target;
    cin >> n >> target;
    vector<long long> p(n + 1, 0);
    for (int i = 0; i < n; i++) {
        long long v;
        cin >> v;
        p[i + 1] = p[i] + v - target;
    }
    vector<int> st;
    for (int i = 0; i <= n; i++)
        if (st.empty() || p[i] < p[st.back()]) st.push_back(i);
    int best = 0;
    for (int j = n; j >= 1; j--) {
        while (!st.empty() && p[st.back()] < p[j]) {
            best = max(best, j - st.back());
            st.pop_back();
        }
    }
    cout << best << "\n";
    return 0;
}
