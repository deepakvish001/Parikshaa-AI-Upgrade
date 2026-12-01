#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, c;
    cin >> a >> b >> c;                                  // viz: read
    if (a > b) { int t = a; a = b; b = t; }              // viz: swap1
    if (b > c) { int t = b; b = c; c = t; }              // viz: swap2
    if (a > b) { int t = a; a = b; b = t; }              // viz: swap3
    cout << a << " " << b << " " << c << "\n";           // viz: print
    return 0;
}
