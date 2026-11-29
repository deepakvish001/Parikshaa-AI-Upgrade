#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    if (a > b) { int t = a; a = b; b = t; }
    if (b > c) { int t = b; b = c; c = t; }
    // the third compare-swap is missing: when the smallest number starts last, it ends in the middle
    cout << a << " " << b << " " << c << "\n";
    return 0;
}
