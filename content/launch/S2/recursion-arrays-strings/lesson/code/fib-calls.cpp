#include <bits/stdc++.h>
using namespace std;

long long calls = 0;

long long fib(int n) {
    calls++;
    if (n <= 1) return n;                    // fib(0) = 0, fib(1) = 1
    return fib(n - 1) + fib(n - 2);          // TWO calls: the tree doubles
}

int main() {
    for (int n : {10, 20, 30}) {
        calls = 0;
        long long f = fib(n);
        cout << "fib(" << n << ") = " << f << " after " << calls << " calls\n";
    }
    return 0;
}
