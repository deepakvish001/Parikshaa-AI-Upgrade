#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b;
    cin >> a >> b;                             // viz: read
    bool nonzero = b != 0;                     // viz: guard
    bool ok = nonzero && a % b == 0;           // viz: check
    string ans;
    if (ok) {
        ans = "YES";
    } else {
        ans = "NO";
    }
    cout << ans << "\n";                       // viz: print
    return 0;
}
