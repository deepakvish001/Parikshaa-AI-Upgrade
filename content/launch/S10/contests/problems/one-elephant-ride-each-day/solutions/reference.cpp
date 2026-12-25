#include <bits/stdc++.h>
using namespace std;

int daysNeeded(const vector<int>& a, long long limit) {
    int days = 1;
    long long total = 0, top = 0;
    for (int x : a) {
        total += x;
        top = max(top, (long long)x);
        if (total - top > limit) {
            days++;
            total = x;
            top = x;
        }
    }
    return days;
}

// a[0..n-1] are the walking times. Return the smallest daily limit T.
long long minLimit(int n, int d, const vector<int>& a) {
    long long lo = 0, hi = accumulate(a.begin(), a.end(), 0LL);
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (daysNeeded(a, mid) <= d) {  // viz: try
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << minLimit(n, d, a) << '\n';
    return 0;
}
