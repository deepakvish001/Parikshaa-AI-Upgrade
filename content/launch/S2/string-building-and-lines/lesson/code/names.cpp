#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    string rest;
    getline(cin, rest);              // eat the end of the line that held n
    for (int i = 1; i <= n; i++) {
        string line;
        getline(cin, line);          // a full line, spaces included
        stringstream ss(line);
        string first, last;
        ss >> first >> last;
        cout << i << ": " << last << ", " << first << '\n';
    }
    return 0;
}
