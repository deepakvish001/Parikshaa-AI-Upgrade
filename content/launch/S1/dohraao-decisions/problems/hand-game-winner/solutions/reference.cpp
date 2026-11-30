#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    char a, b;
    cin >> a >> b;                                                                     // viz: read
    string ans;
    if (a == b) {                                                                      // viz: same
        ans = "DRAW";
    } else if ((a == 'R' && b == 'S') || (a == 'P' && b == 'R') || (a == 'S' && b == 'P')) {   // viz: first
        ans = "FIRST";
    } else {
        ans = "SECOND";                                                                // viz: second
    }
    cout << ans << "\n";                                                               // viz: print
    return 0;
}
