#include <bits/stdc++.h>
using namespace std;

// Add x to positions l..r of a (1-based, both ends included).
// a is a reference (&) to main's vector: change it in place.
void addRange(vector<long long>& a, int l, int r, long long x) {
    // TODO: your code here
}

// Write the smallest value of a into lo and the biggest into hi.
void minAndMax(const vector<long long>& a, long long& lo, long long& hi) {
    // TODO: your code here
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
