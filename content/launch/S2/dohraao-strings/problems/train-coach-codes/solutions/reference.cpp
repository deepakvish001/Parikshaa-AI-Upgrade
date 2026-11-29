#include <bits/stdc++.h>
using namespace std;

// One letter names the class. G only ever starts GN.
string className(char letter) {
    if (letter == 'S') return "SLEEPER";
    if (letter == 'B') return "AC3";
    if (letter == 'A') return "AC2";
    if (letter == 'H') return "FIRST";
    return "GENERAL";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string code;
        cin >> code;
        // GN has two letters, every other class has one. The digits after it, if any, are the number.
        int start = (code[0] == 'G') ? 2 : 1;
        string cls = className(code[0]);
        int num = 0;
        for (int i = start; i < (int)code.size(); i++) num = num * 10 + (code[i] - '0');
        out += cls + " " + to_string(num);  // viz: code
        out += '\n';
    }
    cout << out;
    return 0;
}
