#include <bits/stdc++.h>
using namespace std;

// Wrong: a hand-written quick sort that always takes the first item as the pivot.
// On weights that are already sorted (or all equal) every pivot is the smallest item of its
// range, so each call peels off one item: about n * n / 2 comparisons and a
// recursion 100000 calls deep for n = 100000: about 5 * 10^9 comparisons. It runs out of time (or stack).
void quickSortFirst(vector<long long>& a, int lo, int hi) {
    if (lo >= hi) return;
    long long pivot = a[lo];
    int i = lo;
    for (int j = lo + 1; j <= hi; j++) {
        if (a[j] < pivot) swap(a[++i], a[j]);
    }
    swap(a[lo], a[i]);
    quickSortFirst(a, lo, i - 1);
    quickSortFirst(a, i + 1, hi);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> s(n);
        for (auto& x : s) cin >> x;
        quickSortFirst(s, 0, n - 1);
        int m = (n + 1) / 2;
        vector<long long> b(n);
        for (int i = 0; i < n; i++) b[i] = (i % 2 == 0) ? s[m - 1 - i / 2] : s[n - 1 - i / 2];
        bool good = true;
        for (int i = 0; i + 1 < n; i++) {
            if ((i % 2 == 0) ? !(b[i] < b[i + 1]) : !(b[i] > b[i + 1])) good = false;
        }
        if (!good) {
            out += "-1\n";
            continue;
        }
        for (int i = 0; i < n; i++) {
            if (i) out += ' ';
            out += to_string(b[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
