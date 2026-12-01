#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;                        // viz: read
    string ans;
    if (t < 18) {                    // viz: cold
        ans = "COLD";
    } else if (t <= 26) {            // viz: pleasant
        ans = "PLEASANT";
    } else {
        ans = "HOT";
    }
    cout << ans << "\n";             // viz: print
    return 0;
}
