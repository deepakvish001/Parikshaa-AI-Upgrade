#include <bits/stdc++.h>
using namespace std;

// Return the largest number of combos around the ring.
long long mostCombos(const vector<int>& a) {
    int n = a.size();
    auto total = [&](long long t) {
        long long rest = a[0] - t;
        int got = t;
        for (int i = 1; i < n; i++) {
            long long cap = i == n - 1 ? a[i] - t : a[i];
            long long x = min(rest, cap);
            got += x;
            rest = cap - x;
        }
        return got;
    };
    long long lo = 0, hi = min(a[0], a[n - 1]);
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        long long here = total(mid), right = total(mid + 1);  // viz: search
        if (right > here) lo = mid + 1;
        else hi = mid;
    }
    return total(lo);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << mostCombos(a) << '\n';
    return 0;
}
