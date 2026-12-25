#include <bits/stdc++.h>
using namespace std;

long long kthCharge(int n, long long k, const vector<int>& w) {
    vector<int> before(n, -1), after(n, n), st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && w[st.back()] >= w[i]) {
            after[st.back()] = i;
            st.pop_back();
        }
        before[i] = st.empty() ? -1 : st.back();
        st.push_back(i);
    }
    long long low = 1, high = 1;
    for (int i = 0; i < n; i++) high = max(high, (long long)w[i] * (after[i] - before[i] - 1));
    while (low < high) {
        long long mid = low + (high - low) / 2;
        long long found = 0;
        for (int left = 0; left < n; left++) {
            long long lightest = w[left];
            for (int right = left; right < n; right++) {
                lightest = min(lightest, (long long)w[right]);
                if (lightest * (right - left + 1) <= mid) found++;
            }
        }
        if (found >= k) high = mid;  // viz: test
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << kthCharge(n, k, w) << '\n';
    return 0;
}
