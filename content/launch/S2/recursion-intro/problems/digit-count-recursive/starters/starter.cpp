#include <bits/stdc++.h>
using namespace std;

// Return the number of digits of n (0 has 1 digit), using recursion (no loop).
// Base case: n < 10. Recursive case: use digitCount(n / 10).
int digitCount(long long n) {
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
        out += to_string(digitCount(n));
        out += '\n';
    }
    cout << out;
    return 0;
}
