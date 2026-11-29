#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int p, w;
    cin >> p >> w;                      // viz: read
    bool people_ok = p <= 8;            // viz: people
    bool weight_ok = w <= 680;          // viz: weight
    string ans;
    if (people_ok && weight_ok) {       // viz: check
        ans = "OK";
    } else {
        ans = "OVERLOAD";
    }
    cout << ans << "\n";                // viz: print
    return 0;
}
