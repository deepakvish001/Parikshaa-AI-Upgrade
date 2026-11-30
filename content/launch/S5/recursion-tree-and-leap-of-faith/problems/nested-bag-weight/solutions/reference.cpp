#include <bits/stdc++.h>
using namespace std;

// Reads the bag that starts at s[pos] (an opening bracket) and returns its total pay.
// pos is moved forward to the character just after the bag's closing bracket.
// The pay can reach about 1.7 * 10^11, so it is long long. The depth is at most 2000 frames.
long long parseBag(const string& s, int& pos, int depth) {
    // s[pos] is the "(" that opens this bag: skip it.
    pos++;
    // Read the whole weight, digit by digit (it can have up to 4 digits).
    long long weight = 0;
    while (isdigit((unsigned char)s[pos])) {
        weight = weight * 10 + (s[pos] - '0');
        pos++;
    }
    long long pay = weight * depth;  // viz: own
    // Leap of faith: parseBag reads one whole inner bag and returns its pay.
    while (s[pos] == '(') {
        long long inner = parseBag(s, pos, depth + 1);
        pay += inner;  // viz: inner
    }
    // s[pos] is the ")" that closes this bag: skip it.
    pos++;
    return pay;  // viz: close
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
        int pos = 0;
        out += to_string(parseBag(s, pos, 1));
        out += '\n';
    }
    cout << out;
    return 0;
}
