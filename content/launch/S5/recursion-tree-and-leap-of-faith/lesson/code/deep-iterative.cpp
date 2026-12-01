#include <bits/stdc++.h>
using namespace std;

// Recursive: depth n. Fine for small n; at 10^7 it would crash on an 8 MB stack.
long long sumToRec(long long n) {
    if (n == 0) return 0;
    return n + sumToRec(n - 1);
}

// Iterative: the same work, no frames pile up. Safe for any n.
long long sumToLoop(long long n) {
    long long total = 0;
    for (long long k = n; k >= 1; k--) total += k;  // the frames' work, bottom to top
    return total;
}

int main() {
    cout << sumToRec(5000) << "\n";
    cout << sumToLoop(100000) << "\n";
    cout << sumToLoop(10000000) << "\n";
    return 0;
}
