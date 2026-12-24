#include <bits/stdc++.h>
using namespace std;

long long leastLoss(int s, const vector<int>& x, const vector<int>& r) {
    vector<long long> at(x.begin(), x.end()), rate(r.begin(), r.end());
    int k = lower_bound(x.begin(), x.end(), s) - x.begin();
    at.insert(at.begin() + k, s);
    rate.insert(rate.begin() + k, 0);
    int m = at.size();
    vector<long long> pre(m + 1, 0);
    for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + rate[i];
    long long total = pre[m];
    const long long big = 1LL << 60;
    vector<long long> left(m, big), right(m, big);
    for (int i = k; i >= 0; i--) {
        vector<long long> belowLeft = left, belowRight = right;
        left.assign(m, big);
        right.assign(m, big);
        for (int j = k; j < m; j++) {
            if (i == k && j == k) {
                left[j] = right[j] = 0;
                continue;
            }
            if (i < k) {
                long long out = total - pre[j + 1] + pre[i + 1];
                left[j] = std::min(belowLeft[j] + 2 * (at[i + 1] - at[i]) * out, belowRight[j] + 2 * (at[j] - at[i]) * out);
            }
            if (j > k) {
                long long out = total - pre[j] + pre[i];
                right[j] = std::min(right[j - 1] + (at[j] - at[j - 1]) * out, left[j - 1] + (at[j] - at[i]) * out);
            }
        }
        int row = i;  // viz: row
        (void)row;
    }
    return std::min(left[m - 1], right[m - 1]);
}

int main() {
    int n, s;
    cin >> n >> s;
    vector<int> x(n), r(n);
    for (int& v : x) cin >> v;
    for (int& v : r) cin >> v;
    cout << leastLoss(s, x, r) << '\n';
    return 0;
}
