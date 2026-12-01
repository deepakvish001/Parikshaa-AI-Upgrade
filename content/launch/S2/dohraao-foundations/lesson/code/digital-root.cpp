#include <bits/stdc++.h>
using namespace std;

int digitSum(long long n) {
    if (n < 10) return (int)n;
    return (int)(n % 10) + digitSum(n / 10);
}

// Keep adding the digits until one digit is left.
int digitalRoot(long long n) {
    if (n < 10) return (int)n;
    return digitalRoot(digitSum(n));
}

int main() {
    long long n;
    while (cin >> n) cout << n << " -> " << digitalRoot(n) << '\n';
    return 0;
}
