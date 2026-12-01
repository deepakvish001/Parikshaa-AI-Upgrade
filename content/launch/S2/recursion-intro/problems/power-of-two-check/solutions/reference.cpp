#include <bits/stdc++.h>
using namespace std;

bool isPowerOfTwo(long long n) {
    // Base case 1: one team left is the champion, and 1 = 2^0.
    if (n == 1) {
        return true;  // viz: one
    }
    // Base case 2: an odd number of teams (more than 1) cannot be paired.
    if (n % 2 == 1) {
        return false;  // viz: odd
    }
    // Recursive case: n is even, so the next round has n / 2 teams.
    long long half = n / 2;  // viz: halve
    return isPowerOfTwo(half);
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
        string answer = isPowerOfTwo(n) ? "YES" : "NO";
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
