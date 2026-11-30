#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, y, s;
    cin >> m >> y >> s;                                  // viz: read
    bool merit = m >= 85 && y <= 250000;                 // viz: merit
    bool sports = s == 1 && m >= 60;                     // viz: sports
    string ans;
    if (merit || sports) {                               // viz: check
        ans = "ELIGIBLE";
    } else {
        ans = "NOT ELIGIBLE";
    }
    cout << ans << "\n";                                 // viz: print
    return 0;
}
