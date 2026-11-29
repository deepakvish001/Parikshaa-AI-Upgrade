#include <bits/stdc++.h>
using namespace std;

// Wrong: calls toupper where tolower was meant, so every letter comes out as a capital.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    stringstream ss(line);
    string w, out;
    bool first = true;
    while (ss >> w) {
        for (char& c : w) c = (char)toupper(c);
        if (!first) out += ' ';
        out += w;
        first = false;
    }
    cout << out << '\n';
    return 0;
}
