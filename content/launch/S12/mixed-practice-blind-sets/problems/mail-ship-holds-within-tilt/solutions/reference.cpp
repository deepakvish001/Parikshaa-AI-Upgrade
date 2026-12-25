#include <bits/stdc++.h>
using namespace std;

struct Second {
    const vector<long long>& w;
    const vector<long long>& first;
    long long big, last, total;
    int n;
    void walk(int i, long long s, long long low, long long high) {
        if (high - low > 2 * big) return;
        if (i == n) {
            long long lo = max(-big - low, -last - s), hi = min(big - high, last - s);
            if (lo <= hi) {
                total += upper_bound(first.begin(), first.end(), hi) - lower_bound(first.begin(), first.end(), lo);  // viz: match
            }
            return;
        }
        walk(i + 1, s + w[i], low, max(high, s + w[i]));
        walk(i + 1, s - w[i], min(low, s - w[i]), high);
    }
};
// Return the number of ways to choose holds; big is B and last is T.
long long safeLoadings(int n, const vector<long long>& w, long long big, long long last) {
    int half = n / 2;
    vector<long long> first = {0};
    for (int i = 0; i < half; i++) {
        vector<long long> grown;
        for (long long d : first) {
            if (d + w[i] <= big) grown.push_back(d + w[i]);
            if (d - w[i] >= -big) grown.push_back(d - w[i]);
        }
        first.swap(grown);
    }
    sort(first.begin(), first.end());
    Second second{w, first, big, last, 0, n};
    second.walk(half, 0, 0, 0);
    return second.total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long big, last;
    cin >> n >> big >> last;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    cout << safeLoadings(n, w, big, last) << '\n';
    return 0;
}
