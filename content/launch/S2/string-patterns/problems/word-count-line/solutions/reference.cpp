#include <bits/stdc++.h>
using namespace std;

// ss >> w skips any number of spaces, so every w is one real word.
int countWords(const string& line) {
    stringstream ss(line);
    string w;
    int count = 0;
    while (ss >> w) {
        count++;  // viz: word
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    cout << countWords(line) << '\n';
    return 0;
}
