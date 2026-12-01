#include <bits/stdc++.h>
using namespace std;

// Wrong: quick sort with the first item as the pivot and a Lomuto split.
// On sorted sheets the first item is the smallest, nothing goes to its left, and each call
// peels off one item: n(n - 1) / 2 = 4999950000 comparisons and 100000 nested calls for
// n = 100000. A reversed bundle is just as bad, and so is one where all sheets are equal.
// It runs out of time, or out of stack first.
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
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    quickSortFirst(a, 0, n - 1);
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
