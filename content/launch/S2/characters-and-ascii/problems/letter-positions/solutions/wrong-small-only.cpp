#include <bits/stdc++.h>
using namespace std;

// Wrong: uses c - 'a' + 1 for every letter. For a capital it is negative: 'D' - 'a' + 1 = -28.
int positionOf(char c) {
    return c - 'a' + 1;
}

int main() {
    string s;
    cin >> s;
    for (size_t i = 0; i < s.size(); i++) {
        if (i > 0) cout << ' ';
        cout << positionOf(s[i]);
    }
    cout << '\n';
    return 0;
}
