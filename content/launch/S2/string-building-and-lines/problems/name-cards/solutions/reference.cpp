#include <bits/stdc++.h>
using namespace std;

// Every letter as a capital.
string upperWord(const string& s) {
    string r;
    for (char c : s) r += (char)toupper((unsigned char)c);
    return r;
}

// The first letter as a capital, every other letter small.
string titleWord(const string& s) {
    string r;
    for (int i = 0; i < (int)s.size(); i++) {
        if (i == 0) r += (char)toupper((unsigned char)s[i]);
        else r += (char)tolower((unsigned char)s[i]);
    }
    return r;
}

string makeCard(const string& line) {
    stringstream ss(line);
    string first, last, city;
    ss >> first >> last >> city;  // viz: split
    string card = upperWord(last) + ", " + titleWord(first) + " (" + city + ")";  // viz: card
    return card;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    string line;
    getline(cin, line);  // eat the end of the line that held n
    string out;
    for (int k = 0; k < n; k++) {
        getline(cin, line);
        string answer = makeCard(line);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
