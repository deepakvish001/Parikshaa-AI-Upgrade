#include <iostream>
using namespace std;

int main() {
    int m;
    cin >> m;
    if (m > 33) {            // "33 or more" needs >=; with > a child with exactly 33 fails
        cout << "PASS\n";
    } else {
        cout << "FAIL\n";
    }
    return 0;
}
