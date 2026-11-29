#include <bits/stdc++.h>
using namespace std;

// Divisible by 4, except centuries, except multiples of 400.
bool isLeap(int y) {
    bool by4 = y % 4 == 0;      // viz: four
    bool by100 = y % 100 == 0;  // viz: hundred
    bool by400 = y % 400 == 0;  // viz: four-hundred
    return (by4 && !by100) || by400;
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
            cout << "YES\n";  // viz: yes
        } else {
            cout << "NO\n";   // viz: no
        }
    }
    return 0;
}
