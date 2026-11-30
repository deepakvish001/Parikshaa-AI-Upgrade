#include <bits/stdc++.h>
using namespace std;

long long calls = 0;

// Wrong: counts a call only when it reaches a base case (a leaf of the tree).
// The inner calls, the ones that split into two, are never counted.
long long fib(int n) {
    if (n <= 1) {
        calls++;
        return n;
    }
    return fib(n - 1) + fib(n - 2);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        calls = 0;
        long long value = fib(n);
        cout << value << " " << calls << "\n";
    }
    return 0;
}
