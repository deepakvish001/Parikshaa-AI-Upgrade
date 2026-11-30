#include <bits/stdc++.h>
using namespace std;

long long calls = 0;

// Return fib(n) with plain recursion: fib(n - 1) + fib(n - 2).
// Add 1 to calls every time fib is called (base cases too).
// Base case: fib(0) = 0, fib(1) = 1.
long long fib(int n) {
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
        int n;
        cin >> n;
        calls = 0;
        long long value = fib(n);
        out += to_string(value) + " " + to_string(calls) + "\n";
    }
    cout << out;
    return 0;
}
