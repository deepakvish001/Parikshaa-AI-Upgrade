#include <bits/stdc++.h>
using namespace std;

// compare works in dictionary order by character codes, so 'Z' (90) comes before 'a' (97).
// It is negative if a comes first, 0 if equal, positive if b comes first.
string firstInOrder(const string& a, const string& b) {
    int c = a.compare(b);
    if (c < 0) return a;
    if (c > 0) return b;
    return "EQUAL";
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
        string answer = firstInOrder(a, b);  // viz: pick
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
