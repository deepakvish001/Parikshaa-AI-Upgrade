#include <bits/stdc++.h>
using namespace std;

vector<int> tmp;  // one shared buffer for every merge

// Sort a[lo..hi] and return the inversions inside it (pairs i < j with a[i] > a[j]).
long long sortCount(vector<int>& a, int lo, int hi) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long long inv = sortCount(a, lo, mid) + sortCount(a, mid + 1, hi);
    int i = lo, j = mid + 1, w = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) tmp[w++] = a[i++];
        else {
            inv += mid - i + 1;  // a[i..mid] are all bigger than a[j]
            tmp[w++] = a[j++];
        }
    }
    while (i <= mid) tmp[w++] = a[i++];
    while (j <= hi) tmp[w++] = a[j++];
    for (w = lo; w <= hi; w++) a[w] = tmp[w];
    return inv;
}

// Ropes i < j cross exactly when p[i] > p[j]: count the inversions on a copy.
long long countCrossings(vector<int> p) {
    tmp.assign(p.size(), 0);
    return sortCount(p, 0, (int)p.size() - 1);
}

// Change in the crossing count when the right ends of ropes x and y (0-based) are swapped.
// Only the pair (x, y) and the ropes between x and y can change.
long long swapDelta(const vector<int>& p, int x, int y) {
    if (x == y) return 0;
    if (x > y) std::swap(x, y);
    int u = p[x], v = p[y];
    int sign = (u < v) ? 1 : -1;  // u < v: the pair (x, y) starts to cross; u > v: it stops
    int lo = min(u, v), hi = max(u, v);
    long long c = 0;
    for (int z = x + 1; z < y; z++)
        if (lo < p[z] && p[z] < hi) c++;
    long long delta = sign * (1 + 2 * c);
    return delta;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> p(n);
    for (auto& v : p) cin >> v;
    long long total = countCrossings(p);
    string out = to_string(total) + "\n";
    while (q--) {
        int x, y;
        cin >> x >> y;
        x--, y--;
        // Correct but slow: swap, then count every crossing again with merge sort.
        // That is O(n log n) per query: 10^4 queries on 10^5 ropes is far too slow.
        std::swap(p[x], p[y]);
        total = countCrossings(p);
        out += to_string(total);
        out += '\n';
    }
    cout << out;
    return 0;
}
