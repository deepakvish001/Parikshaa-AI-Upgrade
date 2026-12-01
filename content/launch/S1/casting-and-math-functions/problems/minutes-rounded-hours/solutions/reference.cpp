#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;                               // viz: read
    int shifted = m + 30;                   // viz: shift
    int h = shifted / 60;                   // viz: divide
    cout << h << "\n";                      // viz: print
    return 0;
}
