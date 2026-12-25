#include <bits/stdc++.h>
using namespace std;

int noteChanges(const string& s) {
    int changes = 0;
    for (size_t i = 1; i < s.size(); i++) {
        if (s[i] != s[i - 1]) changes++;  // viz: beat
    }
    return changes;
}

int main() {
    string s;
    cin >> s;
    cout << noteChanges(s) << '\n';
    return 0;
}
