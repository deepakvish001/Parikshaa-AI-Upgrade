#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;                                // viz: read-t
    for (int tc = 1; tc <= t; tc++) {
        long long n;
        cin >> n;                            // viz: read-n
        string ans;
        if (n % 2 == 0) {
            ans = "EVEN";
        } else {
            ans = "ODD";                     // viz: decide
        }
        cout << ans << "\n";                 // viz: print
    }
    return 0;
}
