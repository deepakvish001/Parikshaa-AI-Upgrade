#include <bits/stdc++.h>
using namespace std;

int digitCount(long long n) {
    // Base case: a number below 10 (0 included) has exactly one digit.
    if (n < 10) {
        return 1;  // viz: base
    }
    // Leap of faith: digitCount(n / 10) counts all digits but the last one.
    int rest = digitCount(n / 10);  // viz: back
    return rest + 1;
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
        int answer = digitCount(n);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
