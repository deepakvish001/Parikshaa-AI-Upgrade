#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;                           // viz: read
    string result;
    if (m >= 33) {                      // viz: check
        result = "PASS";                // 33 itself passes, so >=
    } else {
        result = "FAIL";
    }
    cout << result << "\n";             // viz: print
    return 0;
}
