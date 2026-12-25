#include <bits/stdc++.h>
using namespace std;

long long tri(long long m) {
    return m > 0 ? m * (m + 1) / 2 : 0;
}

long long upTo(long long left, long long right, long long k) {
    return tri(k) - tri(k - left) - tri(k - right) + tri(k - left - right);
}

long long totalSpeed(vector<int>& a, int lo, int hi) {
    int n = a.size();
    vector<int> st;
    long long total = 0;
    for (int i = 0; i <= n; i++) {
        while (!st.empty() && (i == n || a[st.back()] >= a[i])) {
            int j = st.back();
            st.pop_back();
            int left = j - (st.empty() ? -1 : st.back());
            int right = i - j;
            long long ways = upTo(left, right, hi) - upTo(left, right, lo - 1);
            total += a[j] * ways; // viz: add
        }
        st.push_back(i);
    }
    return total;
}

int main() {
    int n, lo, hi;
    cin >> n >> lo >> hi;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << totalSpeed(a, lo, hi) << endl;
}
