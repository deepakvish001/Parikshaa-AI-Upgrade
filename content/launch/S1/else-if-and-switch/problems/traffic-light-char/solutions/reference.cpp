#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    char c;
    cin >> c;                                   // viz: read
    string ans;
    switch (c) {                                // viz: jump
        case 'R': ans = "STOP"; break;
        case 'Y': ans = "WAIT"; break;          // viz: pick
        case 'G': ans = "GO"; break;
        default: ans = "INVALID";
    }
    cout << ans << "\n";                        // viz: print
    return 0;
}
