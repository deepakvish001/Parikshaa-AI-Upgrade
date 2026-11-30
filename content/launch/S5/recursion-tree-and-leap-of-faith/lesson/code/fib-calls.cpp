#include <bits/stdc++.h>
using namespace std;

long long calls = 0;  // how many times fib was entered

long long fib(int n) {
    calls++;                          // one node of the recursion tree
    if (n <= 1) return n;             // leaves: fib(0) = 0, fib(1) = 1
    return fib(n - 1) + fib(n - 2);   // two children
}

int main() {
    for (int n : {4, 10, 20, 30}) {
        calls = 0;
        long long f = fib(n);
        cout << "fib(" << n << ") = " << f << ", calls = " << calls << "\n";
    }
    return 0;
}
