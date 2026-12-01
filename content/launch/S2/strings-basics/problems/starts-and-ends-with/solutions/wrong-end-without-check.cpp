#include <bits/stdc++.h>
using namespace std;

bool startsWith(const string& w, const string& p) {
    if (p.size() > w.size()) return false;
    return w.substr(0, p.size()) == p;
}

// Wrong: forgot the length check here. When p is longer than w, w.size() - p.size() is an
// unsigned subtraction that wraps to a huge number, and substr throws std::out_of_range.
bool endsWith(const string& w, const string& p) {
    return w.substr(w.size() - p.size()) == p;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string w, p;
        cin >> w >> p;
        bool a = startsWith(w, p), b = endsWith(w, p);
        if (a && b) cout << "BOTH\n";
        else if (a) cout << "START\n";
        else if (b) cout << "END\n";
        else cout << "NONE\n";
    }
    return 0;
}
