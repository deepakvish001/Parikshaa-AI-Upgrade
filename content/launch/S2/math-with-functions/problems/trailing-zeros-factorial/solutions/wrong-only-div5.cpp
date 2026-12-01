#include <bits/stdc++.h>
using namespace std;

// Wrong: counts only n / 5. Numbers like 25 = 5 * 5 bring a second 5,
// so for n = 25 it prints 5 instead of 6.
long long trailingZeros(long long n) {
    return n / 5;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << trailingZeros(n) << '\n';
    }
    return 0;
}
