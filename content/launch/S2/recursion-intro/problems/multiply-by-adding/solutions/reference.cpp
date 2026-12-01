#include <bits/stdc++.h>
using namespace std;

long long multiply(long long a, int b) {
    // Base case: 0 thalis bring 0 rupees.
    if (b == 0) return 0;  // viz: base
    // Leap of faith: multiply(a, b - 1) is the money for b - 1 thalis. One more thali adds a.
    long long rest = multiply(a, b - 1);
    long long total = a + rest;  // viz: add
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long a;
        int b;
        cin >> a >> b;
        out += to_string(multiply(a, b));
        out += '\n';
    }
    cout << out;
    return 0;
}
