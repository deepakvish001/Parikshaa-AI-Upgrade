#include <bits/stdc++.h>
using namespace std;

// Sum of the digits of n (n >= 0).
int digitSum(long long n) {
    int sum = 0;
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    return sum;
}

int main() {
    long long p = 4071, q = 999;
    cout << digitSum(p) << ' ' << digitSum(q) << '\n';
    if (digitSum(p) > digitSum(q)) cout << "first\n";
    else if (digitSum(p) < digitSum(q)) cout << "second\n";
    else cout << "equal\n";
    return 0;
}
