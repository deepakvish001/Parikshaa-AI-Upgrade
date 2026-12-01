#include <bits/stdc++.h>
using namespace std;

// Return true if y is a leap year, else false.
// Divisible by 4, except centuries, except multiples of 400.
bool isLeap(int y) {
    // TODO: your code here
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int y;
        cin >> y;
        if (isLeap(y)) {
            cout << "YES\n";
        } else {
            cout << "NO\n";
        }
    }
    return 0;
}
