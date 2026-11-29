#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, t;
    int f;
    cin >> a >> t >> f;                                  // viz: read
    bool full = a * 100 >= 75 * t;                       // viz: full
    bool medical = f == 1 && a * 100 >= 60 * t;          // viz: medical
    string ans;
    if (full || medical) {                               // viz: decide
        ans = "ALLOWED";
    } else {
        ans = "DETAINED";
    }
    cout << ans << "\n";                                 // viz: print
    return 0;
}
