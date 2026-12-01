#include <bits/stdc++.h>
using namespace std;

// Bug: the YES/NO rule is right, but the string always starts with 'a'. When there is 1
// more 'b' than 'a' (x = 2, y = 3 in sample 1) it prints ababa: 3 'a' and 2 'b'.
int main() {
    int t;
    cin >> t;
    while (t--) {
        int x, y;
        cin >> x >> y;
        if (abs(x - y) > 1) {
            cout << "NO\n";
            continue;
        }
        string s;
        for (int i = 0; i < x + y; i++) s += (i % 2 == 0) ? 'a' : 'b';
        cout << "YES\n" << s << "\n";
    }
    return 0;
}
