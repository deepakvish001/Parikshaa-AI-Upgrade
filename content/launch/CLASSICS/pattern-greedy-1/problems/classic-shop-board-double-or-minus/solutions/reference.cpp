#include <bits/stdc++.h>
using namespace std;

// The board shows x and must show y. Return the fewest presses.
int fewestPresses(int x, int y) {
    int presses = 0;
    while (y > x) {
        presses++;
        y = y % 2 == 0 ? y / 2 : y + 1;  // viz: back
    }
    return presses + x - y;
}

int main() {
    int x, y;
    cin >> x >> y;
    cout << fewestPresses(x, y) << '\n';
    return 0;
}
