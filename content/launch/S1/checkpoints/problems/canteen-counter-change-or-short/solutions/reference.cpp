#include <bits/stdc++.h>
using namespace std;

int main() {
    int t;
    cin >> t;
    while (t--) {
        int b, m;
        cin >> b >> m;
        if (m > b) cout << "CHANGE " << m - b << '\n';  // viz: pay
        else if (m < b) cout << "SHORT " << b - m << '\n';
        else cout << "EXACT\n";
    }
    return 0;
}
