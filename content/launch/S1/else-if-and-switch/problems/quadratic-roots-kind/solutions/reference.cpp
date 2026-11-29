#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, c;
    cin >> a >> b >> c;                                                // viz: read
    long long disc = b * b - 4 * a * c;                                // viz: disc
    string ans;
    if (disc > 0) {
        ans = "TWO";                                                   // viz: rung
    } else if (disc == 0) {
        ans = "ONE";
    } else {
        ans = "NONE";
    }
    cout << ans << "\n";                                               // viz: print
    return 0;
}
