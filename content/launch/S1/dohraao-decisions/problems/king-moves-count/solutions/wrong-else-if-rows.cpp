#include <iostream>
using namespace std;

int main() {
    int n, r, c;
    cin >> n >> r >> c;
    int rows = 3, cols = 3;
    if (r == 1) rows--;
    else if (r == n) rows--;     // else-if: when r == 1 and r == n (n = 1), only one row is taken away
    if (c == 1) cols--;
    else if (c == n) cols--;
    cout << rows * cols - 1 << "\n";
    return 0;
}
