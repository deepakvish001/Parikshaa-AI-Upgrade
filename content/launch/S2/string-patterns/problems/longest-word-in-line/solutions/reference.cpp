#include <bits/stdc++.h>
using namespace std;

// Strict > keeps the first word when two words are equally long.
string longestWord(const string& line) {
    stringstream ss(line);
    string w, best = "";
    while (ss >> w) {
        int n = w.size();  // viz: look
        if (n > (int)best.size()) {
            best = w;  // viz: best
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    string best = longestWord(line);
    cout << best << ' ' << best.size() << '\n';
    return 0;
}
