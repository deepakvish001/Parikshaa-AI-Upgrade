#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int x, lo, hi;
    cin >> x >> lo >> hi;                                  // viz: read
    bool inside = lo <= x && x <= hi;                      // viz: inside
    bool outside = !inside;                                // viz: flip
    string ans;
    if (outside) {
        ans = "YES";
    } else {
        ans = "NO";
    }
    cout << ans << "\n";                                   // viz: print
    return 0;
}
