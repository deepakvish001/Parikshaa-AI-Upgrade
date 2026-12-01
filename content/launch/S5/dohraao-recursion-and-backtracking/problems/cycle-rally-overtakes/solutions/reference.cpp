#include <bits/stdc++.h>
using namespace std;

vector<long long> buf;  // shared buffer for merging

// Sorts f[lo..hi) and returns how many pairs i < j in it have f[i] > f[j]:
// a rider who left later and finished strictly earlier.
long long sortCount(vector<long long>& f, int lo, int hi) {
    if (hi - lo == 1) {
        long long done = 0;  // viz: base
        return done;
    }
    int mid = (lo + hi) / 2;
    // Leap of faith: both halves come back sorted, with their own pairs counted.
    long long left = sortCount(f, lo, mid);
    long long right = sortCount(f, mid, hi);
    // Count the pairs across the halves while merging.
    int i = lo, j = mid, k = lo;
    long long cross = 0;  // up to about 5 * 10^9: long long
    while (i < mid && j < hi) {
        if (f[i] <= f[j]) {
            buf[k++] = f[i++];  // equal finish times are not an overtake
        } else {
            buf[k++] = f[j++];
            cross += mid - i;  // f[j] beats every rider still waiting in the left half
        }
    }
    while (i < mid) buf[k++] = f[i++];
    while (j < hi) buf[k++] = f[j++];
    for (int t = lo; t < hi; t++) f[t] = buf[t];
    long long total = left + right + cross;  // viz: merge
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long g, dist;
    cin >> n >> g >> dist;
    vector<long long> f(n);
    for (int k = 0; k < n; k++) {
        long long p;
        cin >> p;
        // Rider k (from 0) starts at k * g seconds and rides dist km at p seconds per km.
        f[k] = k * g + dist * p;
    }
    buf.assign(n, 0);
    cout << sortCount(f, 0, n) << '\n';
    return 0;
}
