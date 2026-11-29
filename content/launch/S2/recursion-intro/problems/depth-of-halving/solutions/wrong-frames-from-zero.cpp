#include <bits/stdc++.h>
using namespace std;

int deepest = 0;

// Wrong: the first call is given level 0, so the frames are numbered 0, 1, 2, ...
// and the deepest frame number equals f(n). The stack really holds f(n) + 1 frames:
// steps(1) alone is one frame, not zero.
int steps(long long n, int level) {
    if (n == 1) {
        deepest = level;
        return 0;
    }
    if (n % 2 == 0) return 1 + steps(n / 2, level + 1);
    return 1 + steps(n - 1, level + 1);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        deepest = 0;
        int f = steps(n, 0);
        cout << f << ' ' << deepest << '\n';
    }
    return 0;
}
