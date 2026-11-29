#include <bits/stdc++.h>
using namespace std;

// line is one whole line "first last city" with single spaces, like "aMaN verMA delhi".
// Return "LAST, First (city)": the last name all capitals, the first name with only its
// first letter capital, and the city exactly as typed. Example: "VERMA, Aman (delhi)".
// Tip: stringstream ss(line); ss >> first >> last >> city; splits the line into words.
string makeCard(const string& line) {
    // TODO: your code here
    return "";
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
        out += makeCard(line);
        out += '\n';
    }
    cout << out;
    return 0;
}
