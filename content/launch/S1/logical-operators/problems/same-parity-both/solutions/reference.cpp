#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b;
    cin >> a >> b;                                     // viz: read
    bool both_even = a % 2 == 0 && b % 2 == 0;         // viz: even
    bool both_odd = a % 2 != 0 && b % 2 != 0;          // viz: odd
    string ans;
    if (both_even || both_odd) {
        ans = "SAME";
    } else {
        ans = "DIFFERENT";
    }
    cout << ans << "\n";                               // viz: print
    return 0;
}
