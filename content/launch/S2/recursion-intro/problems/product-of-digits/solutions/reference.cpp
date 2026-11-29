#include <bits/stdc++.h>
using namespace std;

// The biggest product is 9^18 = 150094635296999121, which fits in long long.
long long digitProduct(long long n) {
    // Base case: a one-digit number is its own product.
    if (n < 10) {
        return n;  // viz: base
    }
    // Leap of faith: digitProduct(n / 10) multiplies all digits but the last one.
    long long rest = digitProduct(n / 10);  // viz: back
    return (n % 10) * rest;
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
        long long answer = digitProduct(n);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
