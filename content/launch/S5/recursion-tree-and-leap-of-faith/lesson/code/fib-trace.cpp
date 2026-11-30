#include <bits/stdc++.h>
using namespace std;

// fib(3) with every call and return printed, indented by depth.
int fib(int n, int depth) {
    cout << string(2 * depth, ' ') << "call fib(" << n << ")\n";
    int res;
    if (n <= 1) res = n;
    else res = fib(n - 1, depth + 1) + fib(n - 2, depth + 1);
    cout << string(2 * depth, ' ') << "fib(" << n << ") returns " << res << "\n";
    return res;
}

int main() {
    fib(3, 0);
    return 0;
}
