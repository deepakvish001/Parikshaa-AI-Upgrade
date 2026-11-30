#include <bits/stdc++.h>
using namespace std;

// The longer word wins. On equal length, the one that comes first in dictionary order wins.
string longerWord(const string& a, const string& b) {
    if (a.size() != b.size()) {
        if (a.size() > b.size()) return a;
        return b;
    }
    if (a < b) return a;
    return b;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string a, b;
        cin >> a >> b;
        string answer = longerWord(a, b);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
