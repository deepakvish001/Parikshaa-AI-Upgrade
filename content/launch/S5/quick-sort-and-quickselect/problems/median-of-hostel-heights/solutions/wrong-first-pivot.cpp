#include <bits/stdc++.h>
using namespace std;

// Wrong: quickselect that always takes the FIRST height of the range as the pivot (Lomuto split).
// On random heights it is fast. On sorted heights the pivot is always the smallest of the range
// (and if the largest height is moved to the front, always the largest): it lands at one end, and
// only one height leaves the range per round, about 3n^2/8 comparisons for the median: 3.75 * 10^9
// for n = 10^5.
int lowerMedian(vector<int>& a) {
    int idx = ((int)a.size() - 1) / 2, lo = 0, hi = (int)a.size() - 1;
    while (lo < hi) {
        int pivot = a[lo], i = lo + 1;
        for (int j = lo + 1; j <= hi; j++)
            if (a[j] < pivot) std::swap(a[i++], a[j]);
        std::swap(a[lo], a[i - 1]);
        int p = i - 1;
        if (p == idx) return a[p];
        if (idx < p) hi = p - 1;
        else lo = p + 1;
    }
    return a[idx];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, d;
        cin >> n >> d;
        vector<int> a(n);
        for (int& h : a) cin >> h;
        int m = lowerMedian(a), near = 0;
        for (int h : a)
            if (abs(h - m) <= d) near++;
        cout << m << " " << near << "\n";
    }
    return 0;
}
