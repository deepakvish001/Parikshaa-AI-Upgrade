#include <iostream>
#include <string>
using namespace std;

// Write fixAddress here.
string fixAddress(string s, const string& from, const string& to) {
    // TODO: your code here
    return s;
}

// Write pinOf here.
int pinOf(const string& s) {
    // TODO: your code here
    return 0;
}

// Write cityOrder here.
string cityOrder(const string& s, const string& home) {
    // TODO: your code here
    return "";
}

int main() {
    string home, from, to, line;
    getline(cin, home);
    getline(cin, from);
    getline(cin, to);
    getline(cin, line);
    int n = stoi(line);
    for (int i = 0; i < n; i++) {
        getline(cin, line);
        string fixed = fixAddress(line, from, to);
        cout << fixed << '|' << pinOf(fixed) << '|' << cityOrder(fixed, home) << '\n';
    }
    return 0;
}
