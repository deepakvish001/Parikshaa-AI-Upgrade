#include <bits/stdc++.h>
using namespace std;

// Wrong: only checks 'a'..'z', so a capital letter like 'Q' is treated as "not a letter".
int alphabetPosition(char c) {
    if (c >= 'a' && c <= 'z') return c - 'a' + 1;
    return 0;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        char c;
        cin >> c;
        int pos = alphabetPosition(c);
        cout << (int)c << ' ';
        if (pos > 0) cout << pos << '\n';
        else cout << "-\n";
    }
    return 0;
}
