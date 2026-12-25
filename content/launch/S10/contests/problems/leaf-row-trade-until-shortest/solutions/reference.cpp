#include <bits/stdc++.h>
using namespace std;

int shortestRow(const string& s) {
    int total = 0;
    bool stuck = true;
    for (int i = 0; i < (int)s.size(); i++) {
        total = (total + (s[i] == 'M' ? 1 : 2)) % 3;  // viz: leaf
        if (i > 0 && s[i] == s[i - 1]) stuck = false;
    }
    if (stuck) return (int)s.size();
    return total == 0 ? 2 : 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        cout << shortestRow(s) << '\n';
    }
    return 0;
}
