#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int o, c, t;
    cin >> o >> c >> t;                                  // viz: read
    bool day_open = o < c && o <= t && t < c;            // viz: day
    bool night_open = o > c && (t >= o || t < c);        // viz: night
    string ans;
    if (day_open || night_open) {                        // viz: check
        ans = "OPEN";
    } else {
        ans = "CLOSED";
    }
    cout << ans << "\n";                                 // viz: print
    return 0;
}
