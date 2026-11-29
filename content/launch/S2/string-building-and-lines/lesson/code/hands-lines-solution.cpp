#include <bits/stdc++.h>
using namespace std;

// How many words are in this line?
int wordsIn(const string& line) {
    stringstream ss(line);
    string w;
    int count = 0;
    while (ss >> w) count++;
    return count;
}

int main() {
    int n;
    cin >> n;
    string rest;
    getline(cin, rest);              // eat the end of the line that held n
    for (int i = 0; i < n; i++) {
        string line;
        getline(cin, line);
        cout << wordsIn(line) << '\n';
    }
    return 0;
}
