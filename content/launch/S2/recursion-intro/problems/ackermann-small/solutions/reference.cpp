#include <bits/stdc++.h>
using namespace std;

int ackermann(int m, int n) {
    // Rule 1, the base case: A(0, n) = n + 1.
    if (m == 0) return n + 1;  // viz: zero
    // Rule 2: A(m, 0) = A(m - 1, 1). The first number gets smaller.
    if (n == 0) {
        int res = ackermann(m - 1, 1);  // viz: edge
        return res;
    }
    // Rule 3: A(m, n) = A(m - 1, A(m, n - 1)). First the inner call (same m, smaller n),
    // then the outer call (smaller m, with a possibly much bigger second number).
    int inner = ackermann(m, n - 1);  // viz: inner
    int res = ackermann(m - 1, inner);  // viz: outer
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int m, n;
        cin >> m >> n;
        out += to_string(ackermann(m, n));
        out += '\n';
    }
    cout << out;
    return 0;
}
