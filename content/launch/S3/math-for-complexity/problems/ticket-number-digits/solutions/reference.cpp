#include <bits/stdc++.h>
using namespace std;

// n is up to 10^18, so it needs long long. Pure integer work: no log10, no doubles.
int digitCount(long long n) {
    int digits = 0;               // viz: start
    while (n > 0) {
        n = n / 10;               // viz: divide
        digits++;
    }
    return digits;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int i = 0; i < t; i++) {
        long long n;
        cin >> n;
        out += to_string(digitCount(n));   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
