#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                   // viz: read
    string ans;
    if (n > 0) {                // viz: pos
        ans = "POSITIVE";
    } else if (n < 0) {         // viz: neg
        ans = "NEGATIVE";       // viz: pick
    } else {
        ans = "ZERO";
    }
    cout << ans << "\n";        // viz: print
    return 0;
}
