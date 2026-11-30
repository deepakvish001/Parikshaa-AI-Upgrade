#include <iostream>
using namespace std;

int main() {
    int y;
    cin >> y;
    if (y % 100 != 0 || y % 400 == 0) {    // the "divisible by 4" part is missing: 2023 passes
        cout << "LEAP\n";
    } else {
        cout << "NOT LEAP\n";
    }
    return 0;
}
