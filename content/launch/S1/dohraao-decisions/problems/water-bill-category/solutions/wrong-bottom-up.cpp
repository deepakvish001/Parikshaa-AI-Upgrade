#include <iostream>
using namespace std;

int main() {
    int u;
    cin >> u;
    // the > checks start from the bottom slab: u > 10 is also true for 30 or 500,
    // so every home above 10 stops here and the higher rungs never run
    if (u > 10) {
        cout << "MEDIUM\n";
    } else if (u > 25) {
        cout << "HIGH\n";
    } else if (u > 50) {
        cout << "VERY HIGH\n";
    } else {
        cout << "LOW\n";
    }
    return 0;
}
