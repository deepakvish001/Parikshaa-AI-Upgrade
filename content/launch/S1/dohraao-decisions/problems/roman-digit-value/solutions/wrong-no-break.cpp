#include <iostream>
#include <string>
using namespace std;

int main() {
    char c;
    cin >> c;
    string ans;
    switch (c) {
        case 'I': ans = "1";             // no break: falls through into case 'V'
        case 'V': ans = "5"; break;
        case 'X': ans = "10"; break;
        case 'L': ans = "50"; break;
        case 'C': ans = "100"; break;
        case 'D': ans = "500"; break;
        case 'M': ans = "1000"; break;
        default: ans = "INVALID";
    }
    cout << ans << "\n";
    return 0;
}
