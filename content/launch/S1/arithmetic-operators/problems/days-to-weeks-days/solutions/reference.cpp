#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int d;
    cin >> d;                                   // viz: read
    int w = d / 7;                              // viz: weeks
    int left = d % 7;                           // viz: days
    cout << w << " " << left << "\n";          // viz: print
    return 0;
}
