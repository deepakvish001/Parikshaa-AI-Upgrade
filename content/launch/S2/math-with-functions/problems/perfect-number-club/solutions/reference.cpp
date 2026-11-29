#include <bits/stdc++.h>
using namespace std;

// Sum of the divisors of n that are smaller than n.
long long properDivisorSum(long long n) {
    if (n == 1) return 0;
    long long total = 1;  // every n > 1 has the divisor 1; n itself is never added
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            long long partner = n / i;
            if (i == partner) {
                total += i;  // viz: root
            } else {
                total += i + partner;  // viz: pair
            }
        }
    }
    return total;
}

string classify(long long n) {
    long long s = properDivisorSum(n);
    if (s == n) return "PERFECT";
    if (s > n) return "ABUNDANT";
    return "DEFICIENT";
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
        string answer = classify(n);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
