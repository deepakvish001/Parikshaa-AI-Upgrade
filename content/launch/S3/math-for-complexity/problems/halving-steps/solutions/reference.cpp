#include <bits/stdc++.h>
using namespace std;

// n is up to 10^18, so it needs long long. At most 59 halvings per number.
int halvings(long long n) {
    int steps = 0;                // viz: start
    while (n > 1) {
        n = n / 2;                // viz: halve
        steps++;
    }
    return steps;                 // same as 63 - __builtin_clzll(n) for the original n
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
        out += to_string(halvings(n));   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
