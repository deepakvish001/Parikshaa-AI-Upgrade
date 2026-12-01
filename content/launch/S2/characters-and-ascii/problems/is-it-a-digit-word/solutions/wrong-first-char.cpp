#include <bits/stdc++.h>
using namespace std;

// Wrong: decides from the first character only, so "R2D2" is called LETTERS and "4b" DIGITS.
string kindOf(const string& w) {
    if (w[0] >= '0' && w[0] <= '9') return "DIGITS";
    return "LETTERS";
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string w;
        cin >> w;
        cout << kindOf(w) << '\n';
    }
    return 0;
}
