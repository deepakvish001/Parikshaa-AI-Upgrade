#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    char c;
    cin >> c;                                            // viz: read
    string ans;
    switch (c) {                                         // viz: pick
        case 'I': ans = "1"; break;
        case 'V': ans = "5"; break;
        case 'X': ans = "10"; break;
        case 'L': ans = "50"; break;
        case 'C': ans = "100"; break;
        case 'D': ans = "500"; break;
        case 'M': ans = "1000"; break;
        default: ans = "INVALID";
    }
    cout << ans << "\n";                                 // viz: print
    return 0;
}
