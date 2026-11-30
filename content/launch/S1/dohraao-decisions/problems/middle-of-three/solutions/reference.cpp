#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, c;
    cin >> a >> b >> c;                                  // viz: read
    int ans;
    if ((b < a && a < c) || (c < a && a < b)) {          // viz: check-a
        ans = a;
    } else if ((a < b && b < c) || (c < b && b < a)) {   // viz: check-b
        ans = b;
    } else {
        ans = c;
    }
    cout << ans << "\n";                                 // viz: print
    return 0;
}
