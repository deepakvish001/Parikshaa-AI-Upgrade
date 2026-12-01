#include <bits/stdc++.h>
using namespace std;

string digits;

// Wrong: writes the last digit AFTER the recursive call. The call writes the
// front digits first, so the number comes out in its original order.
void writeReversed(long long n) {
    if (n < 10) {
        digits += char('0' + n);
        return;
    }
    writeReversed(n / 10);
    digits += char('0' + n % 10);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        digits.clear();
        writeReversed(n);
        cout << digits << '\n';
    }
    return 0;
}
