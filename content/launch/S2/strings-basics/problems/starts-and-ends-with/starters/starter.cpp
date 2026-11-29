#include <bits/stdc++.h>
using namespace std;

// Return true if the word w starts with the piece p.
bool startsWith(const string& w, const string& p) {
    // TODO: your code here
    return false;
}

// Return true if the word w ends with the piece p.
bool endsWith(const string& w, const string& p) {
    // TODO: your code here
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string w, p;
        cin >> w >> p;
        bool a = startsWith(w, p), b = endsWith(w, p);
        if (a && b) out += "BOTH\n";
        else if (a) out += "START\n";
        else if (b) out += "END\n";
        else out += "NONE\n";
    }
    cout << out;
    return 0;
}
