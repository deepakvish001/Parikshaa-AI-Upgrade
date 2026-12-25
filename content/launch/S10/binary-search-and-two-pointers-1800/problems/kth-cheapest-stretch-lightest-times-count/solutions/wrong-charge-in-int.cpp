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
    int low = 1, high = 1;
    for (int i = 0; i < n; i++) high = max(high, (int)((long long)w[i] * (after[i] - before[i] - 1)));
    while (low < high) {
        int mid = low + (high - low) / 2;
        long long found = 0;
        for (int i = 0; i < n; i++) {
            long long a = i - before[i], b = after[i] - i;
            long long most = min((long long)mid / w[i], a + b - 1);
            found += most * (most + 1) / 2;
            if (most > a) found -= (most - a) * (most - a + 1) / 2;
            if (most > b) found -= (most - b) * (most - b + 1) / 2;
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
