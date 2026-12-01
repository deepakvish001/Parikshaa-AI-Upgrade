#include <bits/stdc++.h>
using namespace std;

// Takes a and b by reference (long long&): the function works on the caller's own variables,
// so the swap is seen after it returns. A total can reach about 5 * 10^13, so long long.
void swapGullaks(long long& a, long long& b) {
    long long temp = a;  // keep a's old value, or it is lost on the next line
    a = b;
    b = temp;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        // a = money in the gullak Aman holds, b = money in the gullak Bina holds.
        long long a, b;
        int m;
        cin >> a >> b >> m;
        for (int i = 0; i < m; i++) {
            char c;
            cin >> c;
            if (c == 'S') {
                swapGullaks(a, b);  // viz: swap
            } else {
                long long x;
                cin >> x;
                if (c == 'A') a += x;  // viz: add
                else b += x;  // viz: add
            }
        }
        out += to_string(a) + " " + to_string(b) + "\n";
    }
    cout << out;
    return 0;
}
