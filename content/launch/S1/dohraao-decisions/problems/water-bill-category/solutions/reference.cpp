#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int u;
    cin >> u;                        // viz: read
    string ans;
    if (u > 50) {                    // viz: very
        ans = "VERY HIGH";
    } else if (u > 25) {             // viz: high
        ans = "HIGH";
    } else if (u > 10) {
        ans = "MEDIUM";
    } else {
        ans = "LOW";
    }
    cout << ans << "\n";             // viz: print
    return 0;
}
