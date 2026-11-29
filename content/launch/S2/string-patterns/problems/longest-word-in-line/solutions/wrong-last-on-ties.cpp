#include <bits/stdc++.h>
using namespace std;

// Wrong: uses >=, so a later word of the same length replaces the first one,
// and on a tie the LAST longest word is printed.
string longestWord(const string& line) {
    stringstream ss(line);
    string w, best = "";
    while (ss >> w) {
        if (w.size() >= best.size()) best = w;
    }
    return best;
}

int main() {
    string line;
    getline(cin, line);
    string best = longestWord(line);
    cout << best << ' ' << best.size() << '\n';
    return 0;
}
