#include <bits/stdc++.h>
using namespace std;

// Every zero at the end is one 10 = 2 * 5, and there are more 2s than 5s.
// So count the 5s: n / 5 + n / 25 + n / 125 + ...
// Dividing m by 5 each time gives exactly those terms and never overflows.
long long trailingZeros(long long n) {
    long long count = 0;
    long long m = n;
    while (m >= 5) {
        m /= 5;
        count += m;  // viz: add
    }
    return count;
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
        long long answer = trailingZeros(n);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
