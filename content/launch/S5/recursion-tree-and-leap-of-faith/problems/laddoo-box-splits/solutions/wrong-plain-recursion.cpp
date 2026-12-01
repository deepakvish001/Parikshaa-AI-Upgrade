#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): it really splits every box, one call per box. The answer is right,
// but n = 2 * 10^9 makes 3999999999 calls, far more than a second allows.
long long countBoxes(long long n) {
    if (n == 1) return 1;
    long long a = n / 2;
    long long b = n - a;
    return 1 + countBoxes(a) + countBoxes(b);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << countBoxes(n) << '\n';
    }
    return 0;
}
