#include <bits/stdc++.h>
using namespace std;

// Wrong: the swap is right, but the amounts are int. Three deposits of 10^9 rupees already pass
// 2147483647, so the money wraps around to a wrong (often negative) number.
void swapGullaks(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int a, b, m;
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
