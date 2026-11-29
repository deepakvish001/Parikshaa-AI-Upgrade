#include <iostream>
using namespace std;

int main() {
    int W, H, s;
    cin >> W >> H >> s;
    int cols = (W + s - 1) / s;
    int rows = (H + s - 1) / s;
    int total = cols * rows;     // up to 10^12 does not fit in int: it overflows
    cout << total << "\n";
    return 0;
}
