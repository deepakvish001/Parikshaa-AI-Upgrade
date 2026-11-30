#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int l, w;
    cin >> l >> w;                              // viz: read
    int area = l * w;                           // viz: area
    int perimeter = 2 * (l + w);                // viz: perimeter
    cout << area << " " << perimeter << "\n";   // viz: print
    return 0;
}
