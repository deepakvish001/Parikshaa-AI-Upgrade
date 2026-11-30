#include <bits/stdc++.h>
using namespace std;

// Every check compares by division or stops early, so no product ever passes B (at most 10^18).

// Is 2^n <= B? Double p one step at a time and stop as soon as it would pass B.
bool powerFits(long long n, long long B) {
    long long p = 1;
    for (long long k = 0; k < n; k++) {
        if (p > B / 2) return false;
        p = p * 2;                // viz: power
    }
    return true;
}

// Is n! <= B? Multiply by 2, 3, ... and stop as soon as the next product would pass B.
bool factorialFits(long long n, long long B) {
    long long f = 1;
    for (long long i = 2; i <= n; i++) {
        if (f > B / i) return false;
        f = f * i;                // viz: fact
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int q = 0; q < t; q++) {
        long long n, B;
        cin >> n >> B;
        long long L = __lg(n) + 1;   // binary digits of n
        bool fits[6] = {
            n <= B,
            n * L <= B,               // at most 10^9 * 30, fits easily
            n <= B / n,               // n^2 <= B
            n * n <= B / n,           // n^3 <= B; n * n is at most 10^18
            powerFits(n, B),
            factorialFits(n, B)
        };
        string line;
        for (int j = 0; j < 6; j++) {
            if (j) line += ' ';
            line += fits[j] ? "YES" : "NO";
        }
        out += line;   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
