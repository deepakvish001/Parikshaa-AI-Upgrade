#include <iostream>
using namespace std;

int main() {
    int l, w;
    cin >> l >> w;
    int area = l * w;
    int perimeter = 2 * l + w;   // brackets missing: only w is added once
    cout << area << " " << perimeter << "\n";
    return 0;
}
