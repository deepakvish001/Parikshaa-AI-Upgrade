#include <bits/stdc++.h>
using namespace std;

// Wrong: adds s[i] itself, the character code ('0' is 48, '7' is 55),
// instead of the digit s[i] - '0'. Every digit adds 48 too much.
int digitSum(const string& s, int i) {
    if (i == (int)s.size()) return 0;
    return s[i] + digitSum(s, i + 1);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        cout << digitSum(s, 0) << "\n";
    }
    return 0;
}
