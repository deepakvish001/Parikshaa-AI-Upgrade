#include <bits/stdc++.h>
using namespace std;

long long evenSum(int n) {
    // Base case: below 2 there is no even number to add.
    if (n < 2) return 0;  // viz: base
    // An odd n is not added: the answer is the same as for n - 1, which is even.
    if (n % 2 == 1) {
        long long total = evenSum(n - 1);  // viz: odd
        return total;
    }
    // Leap of faith: evenSum(n - 2) is 2 + 4 + ... + (n - 2). We add n to it.
    long long rest = evenSum(n - 2);
    long long total = n + rest;  // viz: add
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
        out += to_string(evenSum(n));
        out += '\n';
    }
    cout << out;
    return 0;
}
