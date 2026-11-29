#include <bits/stdc++.h>
using namespace std;

// Return A(m, n) using the three rules:
//   A(0, n) = n + 1;  A(m, 0) = A(m - 1, 1);  A(m, n) = A(m - 1, A(m, n - 1)).
int ackermann(int m, int n) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int m, n;
        cin >> m >> n;
        out += to_string(ackermann(m, n));
        out += '\n';
    }
    cout << out;
    return 0;
}
