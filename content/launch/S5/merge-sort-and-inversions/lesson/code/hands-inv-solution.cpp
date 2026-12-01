#include <bits/stdc++.h>
using namespace std;

vector<int> a, tmp;   // tmp is made once in main; reuse it in every merge

// Sort a[lo..hi] and return the number of pairs i < j in it with a[i] > a[j].
long long sortCount(int lo, int hi) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long long inv = sortCount(lo, mid) + sortCount(mid + 1, hi);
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
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    a.resize(n);
    for (int& v : a) cin >> v;
    tmp.assign(n, 0);
    cout << sortCount(0, n - 1) << "\n";
    return 0;
}
