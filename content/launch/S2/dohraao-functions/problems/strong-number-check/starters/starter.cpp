#include <bits/stdc++.h>
using namespace std;

// Return d! = 1 * 2 * ... * d. Remember: 0! is 1.
long long factorial(int d) {
    // TODO: your code here
    return 0;
}

// Return the sum of factorial(digit) over every digit of n.
long long digitFactorialSum(long long n) {
    // TODO: your code here
    return 0;
}

// Return true if digitFactorialSum(n) equals n.
bool isStrong(long long n) {
    // TODO: your code here
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << (isStrong(n) ? "YES" : "NO") << '\n';
    }
    return 0;
}
