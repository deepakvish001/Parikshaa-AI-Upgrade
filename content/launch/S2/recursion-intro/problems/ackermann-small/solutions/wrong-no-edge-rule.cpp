#include <bits/stdc++.h>
using namespace std;

// Wrong: rule 2 (n == 0) is forgotten. For m >= 1 and n = 0 the code uses rule 3
// and calls ackermann(m, -1), then ackermann(m, -2), ... : n only goes down, m never
// changes, no base case is ever reached, and the stack overflows.
int ackermann(int m, int n) {
    if (m == 0) return n + 1;
    int inner = ackermann(m, n - 1);
    return ackermann(m - 1, inner);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int m, n;
        cin >> m >> n;
        cout << ackermann(m, n) << '\n';
    }
    return 0;
}
