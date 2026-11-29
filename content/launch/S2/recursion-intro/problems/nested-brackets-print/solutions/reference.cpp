#include <bits/stdc++.h>
using namespace std;

string brackets(int d) {
    // Base case: depth 0 is the empty string, no brackets at all.
    if (d == 0) return "";  // viz: base
    // Leap of faith: brackets(d - 1) is d - 1 nested pairs. Wrap it in one more pair.
    string inner = brackets(d - 1);
    string s = "(" + inner + ")";  // viz: wrap
    return s;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int d;
        cin >> d;
        out += brackets(d);
        out += '\n';
    }
    cout << out;
    return 0;
}
