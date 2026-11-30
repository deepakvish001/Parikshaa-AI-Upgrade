#include <iostream>
#include <cstdlib>
#include <algorithm>
using namespace std;

int main() {
    int h, m;
    cin >> h >> m;
    int x = abs(60 * h - 11 * m);            // forgets h % 12: for 20:10 the hour hand goes past a full turn
    int angle2 = min(x, 720 - x);
    cout << angle2 / 2 << "." << angle2 % 2 * 5 << "\n";
    return 0;
}
