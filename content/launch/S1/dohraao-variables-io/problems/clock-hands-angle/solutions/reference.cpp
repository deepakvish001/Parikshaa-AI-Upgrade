#include <iostream>
#include <cstdlib>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, m;
    cin >> h >> m;                                      // viz: read
    int hour2 = 60 * (h % 12) + m;                      // viz: hour
    int minute2 = 12 * m;                               // viz: minute
    int x = abs(hour2 - minute2);                       // viz: gap
    int angle2 = min(x, 720 - x);                       // viz: smaller
    cout << angle2 / 2 << "." << angle2 % 2 * 5 << "\n";   // viz: print
    return 0;
}
