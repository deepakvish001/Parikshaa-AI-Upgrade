#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// Return n! % MOD, using recursion (no loop). Take % after every multiply.
// Base case: 0! = 1! = 1. Recursive case: use factMod(n - 1).
long long factMod(long long n) {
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
        long long n;
        cin >> n;
        out += to_string(factMod(n));
        out += '\n';
    }
    cout << out;
    return 0;
}
