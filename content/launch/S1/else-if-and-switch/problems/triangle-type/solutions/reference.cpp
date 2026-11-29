#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, c;
    cin >> a >> b >> c;                                                // viz: read
    bool valid = a + b > c && a + c > b && b + c > a;                  // viz: valid
    string ans;
    if (!valid) {
        ans = "INVALID";
    } else if (a == b && b == c) {
        ans = "EQUILATERAL";
    } else if (a == b || b == c || a == c) {
        ans = "ISOSCELES";                                             // viz: rung
    } else {
        ans = "SCALENE";
    }
    cout << ans << "\n";                                               // viz: print
    return 0;
}
