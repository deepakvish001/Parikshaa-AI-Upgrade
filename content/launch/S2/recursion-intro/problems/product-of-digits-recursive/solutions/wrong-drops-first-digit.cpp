#include <bits/stdc++.h>
using namespace std;

// Wrong: the base case returns 1 for a one-digit number ("an empty product is 1"),
// but a one-digit n is a real digit, so the first digit of every number is dropped.
long long digitProduct(long long n) {
    if (n < 10) return 1;
    return (n % 10) * digitProduct(n / 10);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << digitProduct(n) << '\n';
    }
    return 0;
}
