#include <bits/stdc++.h>
using namespace std;

string digits;  // the digits written so far for the current number

// Append the digits of n to digits, last digit first, as text (keep every zero).
// Use recursion (no loop). Base case: n < 10. Recursive case: last digit, then n / 10.
// To append a digit d (0..9): digits += char('0' + d);
void writeReversed(long long n) {
    // TODO: your code here
    return;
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
        digits.clear();
        writeReversed(n);
        out += digits;
        out += '\n';
    }
    cout << out;
    return 0;
}
