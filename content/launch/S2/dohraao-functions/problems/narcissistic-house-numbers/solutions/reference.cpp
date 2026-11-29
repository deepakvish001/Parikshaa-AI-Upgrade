#include <bits/stdc++.h>
using namespace std;

// Drop the last digit until nothing is left. Zeros inside n count as digits too.
int countDigits(long long n) {
    int count = 0;
    while (n > 0) {
        count++;
        n /= 10;
    }
    return count;
}

// Multiply base into result exp times. power(x, 0) = 1.
long long power(long long base, int exp) {
    long long result = 1;
    for (int i = 0; i < exp; i++) result *= base;
    return result;
}

// Every digit raised to the number of digits, all added up.
// The sum can pass 2^31 (999999999 gives about 3.5 * 10^9), so it is long long.
long long digitPowerSum(long long n) {
    int k = countDigits(n);  // viz: count
    long long total = 0;
    while (n > 0) {
        total += power(n % 10, k);
        n /= 10;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        long long s = digitPowerSum(n);  // viz: sum
        string verdict = (s == n) ? "YES" : "NO";
        out += verdict;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
