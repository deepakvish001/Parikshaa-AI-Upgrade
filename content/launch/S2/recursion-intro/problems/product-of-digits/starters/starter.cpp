#include <bits/stdc++.h>
using namespace std;

// Return the product of the digits of n, using recursion (no loop).
// Base case: n < 10. Recursive case: last digit times digitProduct(n / 10).
long long digitProduct(long long n) {
    // TODO: your code here
    return 0;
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
        out += to_string(digitProduct(n));
        out += '\n';
    }
    cout << out;
    return 0;
}
