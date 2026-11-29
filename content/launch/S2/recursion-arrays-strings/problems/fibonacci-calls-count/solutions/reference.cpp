#include <bits/stdc++.h>
using namespace std;

long long calls = 0;

long long fib(int n) {
    // Every call counts itself once, base cases included.
    calls++;
    // Base case: fib(0) = 0, fib(1) = 1.
    if (n <= 1) {
        return n;  // viz: base
    }
    // Leap of faith: both smaller calls return the right value and count their own calls.
    long long total = fib(n - 1) + fib(n - 2);  // viz: back
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        calls = 0;
        long long value = fib(n);
        out += to_string(value) + " " + to_string(calls) + "\n";  // viz: print
    }
    cout << out;
    return 0;
}
