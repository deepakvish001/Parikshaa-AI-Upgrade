// Compares prefixes and suffixes with hashes that overflow 64 bits.
#include <bits/stdc++.h>
using namespace std;
typedef unsigned long long u;

int main() {
    string t, w;
    cin >> t >> w;
    int n = t.size(), m = w.size();
    vector<u> p(n + 1, 1), a(n + 1, 0), b(m + 1, 0);
    for (int i = 0; i < n; i++) p[i + 1] = p[i] * 131;
    for (int i = 0; i < n; i++) a[i + 1] = a[i] * 131 + t[i];
    for (int i = 0; i < m && i < n; i++) b[i + 1] = b[i] * 131 + w[i];
    int found = 0, first = -1;
    for (int i = 0; i + m <= n; i++) {
        int lo = 0, hi = m;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (a[i + mid] - a[i] * p[mid] == b[mid]) lo = mid;
            else hi = mid - 1;
        }
        bool fits = lo == m;
        if (!fits) {
            int rest = m - lo - 1;
            fits = a[i + m] - a[i + lo + 1] * p[rest] == b[m] - b[lo + 1] * p[rest];
        }
        if (fits) {
            found++;
            if (first < 0) first = i + 1;
        }
    }
    cout << found << ' ' << first << '\n';
}
