#include <bits/stdc++.h>
using namespace std;

vector<int> a;
mt19937 rng(12345);   // use rng() % m for a random index

// Return the k-th smallest value (k is 1-based). You may reorder a.
// Use a random pivot, a three-way split (< v, == v, > v), and keep only one side.
int kthSmallest(int k) {
    int idx = k - 1;                              // its index in sorted order
    int lo = 0, hi = (int)a.size() - 1;
    while (true) {
        int v = a[lo + rng() % (hi - lo + 1)];
        int lt = lo, i = lo, gt = hi;             // a[lo..lt-1] < v, a[lt..i-1] == v, a[gt+1..hi] > v
        while (i <= gt) {
            if (a[i] < v) swap(a[lt++], a[i++]);
            else if (a[i] > v) swap(a[i], a[gt--]);
            else i++;
        }
        if (idx < lt) hi = lt - 1;
        else if (idx > gt) lo = gt + 1;
        else return v;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    a.resize(n);
    for (int& v : a) cin >> v;
    cout << kthSmallest(k) << "\n";
    return 0;
}
