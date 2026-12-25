#include <bits/stdc++.h>
using namespace std;

// Return the k-th smallest price of a mirror piece, or -1.
long long kthCheapest(const string& s, const vector<int>& price, long long k) {
    int n = s.size(), size = 2 * n + 1;
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + price[s[i] - 'a'];
    string t(size, '#');
    for (int i = 0; i < n; i++) t[2 * i + 1] = s[i];
    vector<int> d(size, 0);
    int center = 0, right = 0;
    long long total = 0;
    for (int c = 0; c < size; c++) {
        int r = c < right ? min(right - c, d[2 * center - c]) : 0;
        while (c - r - 1 >= 0 && c + r + 1 < size && t[c - r - 1] == t[c + r + 1]) r++;
        d[c] = r;
        if (c + r > right) { center = c; right = c + r; }
        total += (r + 1) / 2;
    }
    if (total < k) return -1;
    long long low = 1, high = pre[n];
    while (low < high) {
        long long mid = (low + high) / 2, cheap = 0;
        for (int c = 0; c < size; c++) {
            int first = c / 2 + 1, last = (c + d[c]) / 2;
            if (first > last || c % 2 == 0) continue;
            long long limit = (mid + pre[c - last] + pre[last]) / 2;
            cheap += upper_bound(pre.begin() + first, pre.begin() + last + 1, limit) - (pre.begin() + first);
        }
        if (cheap >= k) high = mid;  // viz: half
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    vector<int> price(26);
    for (int& x : price) cin >> x;
    long long k;
    cin >> k;
    cout << kthCheapest(s, price, k) << '\n';
    return 0;
}
