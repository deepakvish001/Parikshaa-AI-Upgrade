#include <bits/stdc++.h>
using namespace std;

// The bigger of two numbers. On a tie both are the same, so either is right.
long long maxOfTwo(long long x, long long y) {
    if (x > y) return x;
    return y;
}

long long maxOfThree(long long a, long long b, long long c) {
    long long best = maxOfTwo(a, b);  // viz: first
    best = maxOfTwo(best, c);         // viz: second
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long a, b, c;
        cin >> a >> b >> c;
        long long answer = maxOfThree(a, b, c);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
