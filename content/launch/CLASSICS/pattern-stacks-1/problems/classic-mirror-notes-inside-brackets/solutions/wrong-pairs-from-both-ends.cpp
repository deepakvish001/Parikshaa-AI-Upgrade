#include <bits/stdc++.h>
using namespace std;

// Return the letters of the decoded note.
string readNote(const string& s) {
    int n = s.size();
    vector<int> partner(n, -1), open;
    for (int j = 0; j < n; j++) {
        if (s[j] == '(') {
            open.push_back(j);
        } else if (s[j] == ')') {
            int i = open.front();
            open.erase(open.begin());
            partner[i] = j, partner[j] = i;  // viz: pair
        }
    }
    string out;
    for (int i = 0, step = 1; i < n; i += step) {
        if (partner[i] >= 0) {
            i = partner[i];  // viz: jump
            step = -step;
        } else {
            out += s[i];  // viz: take
        }
    }
    return out;
}

int main() {
    string s;
    cin >> s;
    cout << readNote(s) << '\n';
    return 0;
}
