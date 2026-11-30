#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, c;
    cin >> a >> b >> c;                                  // viz: read
    long long ab = a + b, ac = a + c, bc = b + c;        // viz: sums
    bool ok = ab > c && ac > b && bc > a;                // viz: check
    string ans;
    if (ok) {
        ans = "YES";
    } else {
        ans = "NO";
    }
    cout << ans << "\n";                                 // viz: print
    return 0;
}
