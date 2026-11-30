#include <bits/stdc++.h>
using namespace std;

// Wrong: gets the 400 rule backwards. It treats multiples of 400 as "not leap"
// and other centuries as "leap", so 2000 is NO and 1900 is YES.
bool isLeap(int y) {
    if (y % 400 == 0) return false;
    if (y % 100 == 0) return true;
    return y % 4 == 0;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int y;
        cin >> y;
        cout << (isLeap(y) ? "YES" : "NO") << '\n';
    }
    return 0;
}
