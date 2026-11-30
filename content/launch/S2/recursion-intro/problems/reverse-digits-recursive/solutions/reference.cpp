#include <bits/stdc++.h>
using namespace std;

string digits;  // the digits written so far for the current number

void writeReversed(long long n) {
    // Base case: one digit left. Write it, and the number is done.
    if (n < 10) {
        digits += char('0' + n);  // viz: base
        return;
    }
    // Write the last digit first, then trust writeReversed(n / 10) for the rest.
    digits += char('0' + n % 10);  // viz: last
    writeReversed(n / 10);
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
        out += digits;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
