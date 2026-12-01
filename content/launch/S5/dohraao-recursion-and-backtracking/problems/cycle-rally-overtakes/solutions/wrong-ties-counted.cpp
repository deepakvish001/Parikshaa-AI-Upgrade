#include <bits/stdc++.h>
using namespace std;

vector<long long> buf;

// Wrong: the merge takes the left item only when it is strictly smaller (f[i] < f[j]).
// On equal finish times it takes the right one first and counts the pair, but a rider
// who catches another exactly at the finish line has not overtaken.
long long sortCount(vector<long long>& f, int lo, int hi) {
    if (hi - lo == 1) return 0;
    int mid = (lo + hi) / 2;
    long long left = sortCount(f, lo, mid);
    long long right = sortCount(f, mid, hi);
    int i = lo, j = mid, k = lo;
    long long cross = 0;
    while (i < mid && j < hi) {
        if (f[i] < f[j]) buf[k++] = f[i++];
        else { buf[k++] = f[j++]; cross += mid - i; }
    }
    while (i < mid) buf[k++] = f[i++];
    while (j < hi) buf[k++] = f[j++];
    for (int t = lo; t < hi; t++) f[t] = buf[t];
    return left + right + cross;
}

int main() {
    int n;
    long long g, dist;
    cin >> n >> g >> dist;
    vector<long long> f(n);
    for (int k = 0; k < n; k++) {
        long long p;
        cin >> p;
        f[k] = k * g + dist * p;
    }
    buf.assign(n, 0);
    cout << sortCount(f, 0, n) << '\n';
    return 0;
}
