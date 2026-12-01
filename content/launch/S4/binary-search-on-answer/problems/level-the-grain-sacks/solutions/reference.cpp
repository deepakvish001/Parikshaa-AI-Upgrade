#include <bits/stdc++.h>
using namespace std;

// Can every sack end with at most x kilos? Walk from the back wall to the door.
bool canLevel(const vector<long long>& a, long long x) {
    long long carry = 0;   // kilos that must be poured from sack i into sack i - 1
    for (int i = (int)a.size() - 1; i >= 1; i--) {
        long long v = a[i] + carry;
        carry = v > x ? v - x : 0;   // viz: pour
    }
    return a[0] + carry <= x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    long long lo = 0, hi = *max_element(a.begin(), a.end());   // making no move already works
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (canLevel(a, mid)) {
            ans = mid;   // viz: yes
            hi = mid - 1;
        } else {
            lo = mid + 1;   // viz: no
        }
    }
    cout << ans << '\n';
    return 0;
}
