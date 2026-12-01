#include <bits/stdc++.h>
using namespace std;

mt19937 rng((unsigned)chrono::steady_clock::now().time_since_epoch().count());

// Three-way split of a[lo..hi] around the value v (Dutch national flag pass).
// Afterwards a[lo..lt-1] < v, a[lt..gt] == v, a[gt+1..hi] > v. Returns {lt, gt}.
pair<int, int> partition3(vector<long long>& a, int lo, int hi, long long v) {
    int lt = lo, i = lo, gt = hi;
    while (i <= gt) {
        if (a[i] < v) swap(a[lt++], a[i++]);
        else if (a[i] > v) swap(a[i], a[gt--]);  // the item from gt is new: i stays
        else i++;
    }
    return {lt, gt};
}

// Sort a[lo..hi]: random pivot, three-way split. Recurse into the smaller outer block and
// loop on the bigger one, so the stack is at most about log2 n frames deep.
void quickSort3(vector<long long>& a, int lo, int hi) {
    while (true) {
        if (lo >= hi) {
            return;  // viz: base
        }
        long long v = a[lo + (int)(rng() % (unsigned)(hi - lo + 1))];
        pair<int, int> p = partition3(a, lo, hi, v);  // viz: split
        int lt = p.first, gt = p.second;
        if (lt - lo < hi - gt) {
            quickSort3(a, lo, lt - 1);
            lo = gt + 1;
        } else {
            quickSort3(a, gt + 1, hi);
            hi = lt - 1;
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    quickSort3(a, 0, n - 1);
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
