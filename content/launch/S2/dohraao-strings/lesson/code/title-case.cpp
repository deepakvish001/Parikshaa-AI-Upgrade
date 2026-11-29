#include <bits/stdc++.h>
using namespace std;

// "QUICK" -> "Quick": first letter capital, the rest small.
string titleWord(string w) {
    for (int i = 0; i < (int)w.size(); i++)
        w[i] = (char)(i == 0 ? toupper(w[i]) : tolower(w[i]));
    return w;
}

int main() {
    string line;
    getline(cin, line);
    stringstream ss(line);
    string w, out = "";
    while (ss >> w) {
        if (!out.empty()) out += ' ';     // one space between words
        out += titleWord(w);
    }
    cout << out << '\n';
    return 0;
}
