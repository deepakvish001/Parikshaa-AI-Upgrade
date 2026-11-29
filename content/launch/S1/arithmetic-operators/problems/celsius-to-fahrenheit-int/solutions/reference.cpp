#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int c;
    cin >> c;                 // viz: read
    int f = c * 9 / 5 + 32;   // viz: convert
    cout << f << "\n";        // viz: print
    return 0;
}
