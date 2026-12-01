#include <bits/stdc++.h>
using namespace std;

int swaps = 0;

void show(const string& label, const vector<int>& a, int lo, int hi) {
    cout << label;
    for (int k = lo; k <= hi; k++) cout << " " << a[k];
    cout << "\n";
}

// Lomuto: pivot = a[hi]. Invariant: a[lo..i-1] < pivot, a[i..j-1] >= pivot.
// Returns p, the final index of the pivot.
int lomuto(vector<int>& a, int lo, int hi) {
    int pivot = a[hi];
    int i = lo;                                   // next slot for a small item
    for (int j = lo; j < hi; j++) {
        if (a[j] < pivot) { swap(a[i], a[j]); i++; swaps++; }
    }
    swap(a[i], a[hi]); swaps++;                   // pivot goes between the parts
    return i;
}

// Hoare: pivot = middle value. Invariant: a[lo..i-1] <= pivot, a[j+1..hi] >= pivot.
// Returns j: a[lo..j] <= pivot <= a[j+1..hi]. The pivot is not fixed in place.
int hoare(vector<int>& a, int lo, int hi) {
    int pivot = a[lo + (hi - lo) / 2];
    int i = lo - 1, j = hi + 1;
    while (true) {
        do i++; while (a[i] < pivot);
        do j--; while (a[j] > pivot);
        if (i >= j) return j;
        swap(a[i], a[j]); swaps++;
    }
}

int main() {
    vector<int> start = {6, 3, 8, 5, 1, 9, 2, 5};
    int n = start.size();

    vector<int> a = start;
    swaps = 0;
    int p = lomuto(a, 0, n - 1);
    show("Lomuto, pivot 5:", a, 0, n - 1);
    cout << "  pivot at p = " << p << ", swaps = " << swaps << "\n";
    show("  left  (< 5):", a, 0, p - 1);
    show("  right (>= 5):", a, p + 1, n - 1);

    a = start;
    swaps = 0;
    int j = hoare(a, 0, n - 1);
    show("Hoare, pivot 5:", a, 0, n - 1);
    cout << "  split at j = " << j << ", swaps = " << swaps << "\n";
    show("  left  (<= 5):", a, 0, j);
    show("  right (>= 5):", a, j + 1, n - 1);
    return 0;
}
