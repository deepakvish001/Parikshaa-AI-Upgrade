#include <bits/stdc++.h>
using namespace std;

long long digitSum(long long n) {
    long long total = 0;
    while (n > 0) {
        total += n % 10;
        n /= 10;
    }
    return total;
}

// Wrong: a do-while always runs once, so a one-digit n such as 7 reports 1 step instead of 0.
void solve(long long n) {
    int steps = 0;
    do {
        n = digitSum(n);
        steps++;
    } while (n >= 10);
    cout << n << ' ' << steps << '\n';
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        solve(n);
    }
    return 0;
}
