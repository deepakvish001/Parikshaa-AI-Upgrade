#include <bits/stdc++.h>
using namespace std;

// Slow idea: the recurrence exactly as written, with no memory. Correct, but the tree for n has
// about 3n calls (3 * 10^15 for n = 10^15), because the same small bundles are worked out again and again.
long long work(long long n) {
    if (n == 0) return 0;
    return n + work(n / 2) + work(n / 3) + work(n / 6);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << work(n) << '\n';
    }
    return 0;
}
