#include <bits/stdc++.h>
using namespace std;

// Return d opening brackets followed by d closing brackets, built with recursion:
// one pair "(" + ... + ")" around the answer for d - 1.
string brackets(int d) {
    // TODO: your code here
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int d;
        cin >> d;
        out += brackets(d);
        out += '\n';
    }
    cout << out;
    return 0;
}
