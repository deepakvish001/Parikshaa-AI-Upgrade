#include <bits/stdc++.h>
using namespace std;

long long rideCost(long long low, long long high) {
    long long left = max(0LL, -low), right = max(0LL, high);
    return (int)((int)left + (int)right + (int)min(left, right));
}

long long shortestRide(const vector<long long>& x) {
    if (x.size() == 1) return 0;
    long long lo1 = LLONG_MAX, lo2 = LLONG_MAX, hi1 = LLONG_MIN, hi2 = LLONG_MIN;
    for (long long v : x) {
        lo2 = min(lo2, max(lo1, v));  // viz: see
        lo1 = min(lo1, v);
        hi2 = max(hi2, min(hi1, v));
        hi1 = max(hi1, v);
    }
    return min(rideCost(lo2, hi1), rideCost(lo1, hi2));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n);
    for (auto& v : x) cin >> v;
    cout << shortestRide(x) << '\n';
    return 0;
}
