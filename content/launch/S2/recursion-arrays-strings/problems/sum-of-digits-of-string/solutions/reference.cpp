#include <bits/stdc++.h>
using namespace std;

// s is passed by const reference: no copy and no substring, only the index i moves.
int digitSum(const string& s, int i) {
    // Base case: past the last character, nothing is left to add.
    if (i == (int)s.size()) {
        return 0;  // viz: base
    }
    // One character to one digit: '7' - '0' = 7. Never the character code itself.
    int digit = s[i] - '0';
    // Leap of faith: digitSum(s, i + 1) is the sum of s[i+1..].
    int rest = digitSum(s, i + 1);
    int total = digit + rest;  // viz: add
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string s;
        cin >> s;
        int answer = digitSum(s, 0);
        out += to_string(answer) + "\n";  // viz: print
    }
    cout << out;
    return 0;
}
