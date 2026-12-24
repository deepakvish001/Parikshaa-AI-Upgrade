#include <bits/stdc++.h>
using namespace std;

long long longestNight(const vector<long long>& s, int k) {
    int lo = 0, hi = 0, big = 0;
    for (long long x : s) big = max<long long>(big, x), hi += x;
    lo = 2 * big;
    hi += big;
    while (lo < hi) {
        int mid = (lo + hi) / 2, total = 0, top = 0;  // viz: mid
        int used = 1;
        for (long long x : s) {
            if (total + x + max<long long>(top, x) > mid) used++, total = 0, top = 0;
            total += x;
            top = max<long long>(top, x);
        }
        if (used <= k) hi = mid; else lo = mid + 1;  // viz: try
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> s(n);
    for (auto& x : s) cin >> x;
    cout << longestNight(s, k) << '\n';
    return 0;
}
