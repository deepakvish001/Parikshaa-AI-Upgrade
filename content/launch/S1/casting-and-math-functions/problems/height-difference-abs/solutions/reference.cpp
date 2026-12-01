#include <iostream>
#include <cstdlib>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b;
    cin >> a >> b;                      // viz: read
    int diff = a - b;                   // viz: diff
    int gap = abs(diff);                // viz: absolute
    cout << gap << "\n";               // viz: print
    return 0;
}
