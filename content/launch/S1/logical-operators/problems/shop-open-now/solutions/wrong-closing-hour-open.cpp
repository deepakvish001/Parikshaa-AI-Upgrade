#include <iostream>
using namespace std;

int main() {
    int o, c, t;
    cin >> o >> c >> t;
    // t <= c: the closing hour itself is wrongly counted as open
    if ((o < c && o <= t && t <= c) || (o > c && (t >= o || t <= c))) {
        cout << "OPEN\n";
    } else {
        cout << "CLOSED\n";
    }
    return 0;
}
