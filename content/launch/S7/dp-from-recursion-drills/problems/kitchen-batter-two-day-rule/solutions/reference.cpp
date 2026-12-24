#include <bits/stdc++.h>
using namespace std;

long long batterCups(int n, long long a, long long b, long long p, long long q) {
    if (n == 1) return a;
    long long before = a, last = b;
    for (int day = 3; day <= n; day++) {
        long long today = (p * last + q * before) % 1000000007;  // viz: day
        before = last;
        last = today;
    }
    return last;
}

int main() {
    int n;
    long long a, b, p, q;
    cin >> n >> a >> b >> p >> q;
    cout << batterCups(n, a, b, p, q) << '\n';
    return 0;
}
