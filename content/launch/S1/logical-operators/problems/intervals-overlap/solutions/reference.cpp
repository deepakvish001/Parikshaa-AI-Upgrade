#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, c, d;
    cin >> a >> b;
    cin >> c >> d;                          // viz: read
    bool left_ok = a <= d;                  // viz: left
    bool right_ok = c <= b;                 // viz: right
    string ans;
    if (left_ok && right_ok) {
        ans = "YES";                        // viz: decide
    } else {
        ans = "NO";
    }
    cout << ans << "\n";                    // viz: print
    return 0;
}
