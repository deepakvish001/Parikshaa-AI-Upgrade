#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                           // viz: read
    int shifted = n + 50;               // viz: shift
    int hundreds = shifted / 100;       // viz: cut
    int rounded = hundreds * 100;       // viz: back
    cout << rounded << "\n";           // viz: print
    return 0;
}
