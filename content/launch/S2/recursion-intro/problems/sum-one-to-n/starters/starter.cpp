#include <bits/stdc++.h>
using namespace std;

// Return 1 + 2 + ... + n, using recursion (no loop).
// Base case: n == 0. Recursive case: use sumTo(n - 1).
int sumTo(int n) {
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
        out += to_string(sumTo(n));
        out += '\n';
    }
    cout << out;
    return 0;
}
