#include <bits/stdc++.h>
using namespace std;

mt19937 rng((unsigned)chrono::steady_clock::now().time_since_epoch().count());

// Return the item that would sit at index idx (0-based) if b were sorted.
// Random pivot, three-way split; keep only the part that holds idx. No recursion.
long long quickselect(vector<long long>& b, int idx) {
    int lo = 0, hi = (int)b.size() - 1;
    while (true) {
        long long v = b[lo + (int)(rng() % (unsigned)(hi - lo + 1))];
        int lt = lo, i = lo, gt = hi;  // b[lo..lt-1] < v, b[lt..i-1] == v, b[gt+1..hi] > v
        while (i <= gt) {
            if (b[i] < v) swap(b[lt++], b[i++]);
            else if (b[i] > v) swap(b[i], b[gt--]);
            else i++;
        }
        if (idx < lt) {
            hi = lt - 1;  // viz: left
        } else if (idx <= gt) {
            return v;  // viz: found
        } else {
            lo = gt + 1;  // viz: right
        }
    }
}

// The k-th largest of a[l..r] (1-based, inclusive) is the (len - k)-th item in sorted order.
long long kthLargest(const vector<long long>& a, int l, int r, int k) {
    vector<long long> b(a.begin() + (l - 1), a.begin() + r);
    return quickselect(b, (int)b.size() - k);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    string out;
    while (q--) {
        int l, r, k;
        cin >> l >> r >> k;
        out += to_string(kthLargest(a, l, r, k));
        out += '\n';
    }
    cout << out;
    return 0;
}
