#include <bits/stdc++.h>
using namespace std;

// walk(n) calls walk(n - 1) and walk(n - 2) when n >= 2; walk(0) and walk(1) call nothing.
// Return how many calls walk(n) makes in all, itself included.
long long countCalls(int n) {
    if (n <= 1) return 1;                              // a leaf: only itself
    return 1 + countCalls(n - 1) + countCalls(n - 2);  // itself + both subtrees (trusted)
}

int main() {
    int n;
    cin >> n;
    cout << countCalls(n) << "\n";
    return 0;
}
