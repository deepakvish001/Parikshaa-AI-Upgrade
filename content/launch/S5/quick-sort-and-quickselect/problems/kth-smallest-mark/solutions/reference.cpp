#include <bits/stdc++.h>
using namespace std;

unsigned long long seed = 2026;
int rnd(int m) {  // a small fixed random generator: a random index in 0..m-1
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % (unsigned long long)m);
}

// Quickselect: the k-th smallest (k is 1-based) of a. a is reordered, so pass a copy.
// Each round picks a random pivot value v and runs the three-way partition of a[lo..hi]:
// a[lo..lt-1] < v, a[lt..gt] == v, a[gt+1..hi] > v. Only the side that holds index k - 1 is kept.
int kthSmallest(vector<int>& a, int k) {
    int idx = k - 1, lo = 0, hi = (int)a.size() - 1;
    while (true) {
        int v = a[lo + rnd(hi - lo + 1)];
        int lt = lo, i = lo, gt = hi;
        while (i <= gt) {
            if (a[i] < v) std::swap(a[lt++], a[i++]);
            else if (a[i] > v) std::swap(a[i], a[gt--]);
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

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> marks(n);
    for (int& x : marks) cin >> x;
    string out;
    for (int j = 0; j < q; j++) {
        int k;
        cin >> k;
        vector<int> b = marks;  // quickselect reorders, so each question works on a fresh copy
        out += to_string(kthSmallest(b, k));
        out += '\n';
    }
    cout << out;
    return 0;
}
