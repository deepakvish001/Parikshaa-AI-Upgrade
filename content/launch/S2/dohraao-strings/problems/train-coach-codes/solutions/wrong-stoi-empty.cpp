#include <bits/stdc++.h>
using namespace std;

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
        int start = (code[0] == 'G') ? 2 : 1;
        // Wrong: a code with no number (GN, S) leaves an empty string, and stoi("") throws,
        // so the program stops with a runtime error.
        int num = stoi(code.substr(start));
        out += className(code[0]) + " " + to_string(num) + "\n";
    }
    cout << out;
    return 0;
}
