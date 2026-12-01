#include <bits/stdc++.h>
using namespace std;

// Wrong: the references are right, but the swap has no temporary variable.
// a = b overwrites a's money before it is saved, so after b = a both gullaks hold b's old amount.
void swapGullaks(long long& a, long long& b) {
    a = b;
    b = a;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        int m;
        cin >> a >> b >> m;
        for (int i = 0; i < m; i++) {
            char c;
            cin >> c;
            if (c == 'S') {
                swapGullaks(a, b);
            } else {
                long long x;
                cin >> x;
                if (c == 'A') a += x;
                else b += x;
            }
        }
        cout << a << ' ' << b << '\n';
    }
    return 0;
}
