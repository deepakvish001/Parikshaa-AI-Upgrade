#include <bits/stdc++.h>
using namespace std;

// Write n as text: the length is the digit count, and each character is one digit.
string digitInfo(long long n) {
    string s = to_string(n);  // viz: text
    int total = 0;
    for (char ch : s) {
        total += ch - '0';  // viz: digit
    }
    return to_string(s.size()) + " " + to_string(total);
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
        out += digitInfo(n);
        out += '\n';
    }
    cout << out;
    return 0;
}
