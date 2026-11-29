#include <bits/stdc++.h>
using namespace std;

// Wrong: the vector parameter has no &, so every call adds the points to a fresh copy
// that is thrown away. main's points never change.
void addRange(vector<long long> a, int l, int r, long long x) {
    for (int i = l - 1; i <= r - 1; i++) a[i] += x;
}

void minAndMax(const vector<long long>& a, long long& lo, long long& hi) {
    lo = a[0];
    hi = a[0];
    for (long long v : a) {
        if (v < lo) lo = v;
        if (v > hi) hi = v;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    while (q--) {
        int l, r;
        long long x;
        cin >> l >> r >> x;
        addRange(a, l, r, x);
    }
    long long lo = 0, hi = 0;
    minAndMax(a, lo, hi);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << a[i];
    cout << '\n' << lo << ' ' << hi << '\n';
    return 0;
}
