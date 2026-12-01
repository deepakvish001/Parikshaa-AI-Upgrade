#include <bits/stdc++.h>
using namespace std;

vector<int> tmp;            // made once, reused by every merge
long long merges = 0;

long long sortCount(vector<int>& a, int lo, int hi) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long long inv = sortCount(a, lo, mid) + sortCount(a, mid + 1, hi);
    merges++;
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) tmp[k++] = a[i++];
        else { inv += mid - i + 1; tmp[k++] = a[j++]; }
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (k = lo; k <= hi; k++) a[k] = tmp[k];
    return inv;
}

int main() {
    int n = 100000;
    vector<int> a(n);
    for (int k = 0; k < n; k++) a[k] = n - k;  // n, n-1, ..., 1: every pair is inverted
    tmp.assign(n, 0);                          // the only allocation for the sort
    long long inv = sortCount(a, 0, n - 1);
    cout << "inversions = " << inv << "\n";
    cout << "n(n-1)/2   = " << 1LL * n * (n - 1) / 2 << "\n";
    cout << "as a 32-bit int it would read " << (int)(inv & 0xFFFFFFFFLL) << "\n";
    cout << "merges = " << merges << ", buffers made = 1\n";
    return 0;
}
