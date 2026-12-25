#include <bits/stdc++.h>
using namespace std;

long long countShapes(long long n, long long maxRows, long long maxCols) {
    long long total = 0;
    for (long long d = 1; d * d <= n; d++) {
        if (n % d != 0) continue;  // viz: try
        long long e = n / d;
        if (d <= maxRows && e <= maxCols) total++;
        if (d != e && e <= maxRows && d <= maxCols) total++;
    }
    return total;
}

int main() {
    long long n, maxRows, maxCols;
    cin >> n >> maxRows >> maxCols;
    cout << countShapes(n, maxRows, maxCols) << '\n';
    return 0;
}
