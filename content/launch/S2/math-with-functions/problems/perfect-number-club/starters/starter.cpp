#include <bits/stdc++.h>
using namespace std;

// Return the sum of the divisors of n that are smaller than n.
// Tip: walk the pairs (i, n / i) while i * i <= n; remember n = 1.
long long properDivisorSum(long long n) {
    // TODO: your code here
    return 0;
}

// Return "PERFECT", "ABUNDANT" or "DEFICIENT" by comparing properDivisorSum(n) with n.
string classify(long long n) {
    // TODO: your code here
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << classify(n) << '\n';
    }
    return 0;
}
