#include <bits/stdc++.h>
using namespace std;

// Wrong: reads into an int. For a value above 2147483647, cin >> n fails: n is set to the
// largest int and cin stops reading, so every later number comes out as 0.
string digitInfo(int n) {
    string s = to_string(n);
    int total = 0;
    for (char ch : s) total += ch - '0';
    return to_string(s.size()) + " " + to_string(total);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        cout << digitInfo(n) << '\n';
    }
    return 0;
}
