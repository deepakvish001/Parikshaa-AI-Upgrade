#include <bits/stdc++.h>
using namespace std;

const string DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// code is written in base a. Return the same number written in base b.
string changeBase(const string& code, int a, int b) {
    long long value = 0;
    for (char ch : code) {
        value = value * a + (long long)DIGITS.find(ch);  // viz: read
    }
    string out;
    while (value > 0) {
        out.insert(out.begin(), DIGITS[value % b]);  // viz: write
        value /= b;
    }
    return out.empty() ? "0" : out;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        int a, b;
        string code;
        cin >> a >> b >> code;
        cout << changeBase(code, a, b) << '\n';
    }
    return 0;
}
