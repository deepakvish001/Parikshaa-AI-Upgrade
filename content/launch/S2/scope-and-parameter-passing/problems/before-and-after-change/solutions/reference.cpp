#include <bits/stdc++.h>
using namespace std;

// vector<long long>& : a is main's vector itself, so the points really change.
// l and r are 1-based and both ends are included.
void addRange(vector<long long>& a, int l, int r, long long x) {
    for (int i = l - 1; i <= r - 1; i++) {
        a[i] += x;  // viz: add
    }
}

// Two answers through references. Start both from a real value, a[0], never from 0.
void minAndMax(const vector<long long>& a, long long& lo, long long& hi) {
    lo = a[0];
    hi = a[0];
    for (long long v : a) {
        if (v < lo) lo = v;
        if (v > hi) hi = v;
    }
    return;  // viz: done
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
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n' + to_string(lo) + ' ' + to_string(hi) + '\n';
    cout << out;
    return 0;
}
