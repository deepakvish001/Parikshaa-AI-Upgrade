#include <bits/stdc++.h>
using namespace std;

// Wrong: keeps the points in int. Three changes of 10^9 on the same student pass
// 2^31 - 1, and the addition overflows (undefined behaviour).
void addRange(vector<int>& a, int l, int r, int x) {
    for (int i = l - 1; i <= r - 1; i++) a[i] += x;
}

void minAndMax(const vector<int>& a, int& lo, int& hi) {
    lo = a[0];
    hi = a[0];
    for (int v : a) {
        if (v < lo) lo = v;
        if (v > hi) hi = v;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    while (q--) {
        int l, r, x;
        cin >> l >> r >> x;
        addRange(a, l, r, x);
    }
    int lo = 0, hi = 0;
    minAndMax(a, lo, hi);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << a[i];
    cout << '\n' << lo << ' ' << hi << '\n';
    return 0;
}
