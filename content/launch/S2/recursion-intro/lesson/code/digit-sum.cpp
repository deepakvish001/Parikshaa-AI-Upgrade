#include <bits/stdc++.h>
using namespace std;

int digitSum(long long n) {
    if (n < 10) return (int)n;               // one digit: the sum is the digit
    return (int)(n % 10) + digitSum(n / 10); // last digit + the sum of the rest
}

int main() {
    cout << digitSum(9045) << '\n';
    cout << digitSum(7) << '\n';
    cout << digitSum(999999999999LL) << '\n';
    return 0;
}
