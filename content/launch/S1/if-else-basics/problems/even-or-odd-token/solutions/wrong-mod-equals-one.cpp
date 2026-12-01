#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n % 2 == 1) {        // -15 % 2 is -1 in C++, so negative odd numbers fall into else
        cout << "ODD\n";
    } else {
        cout << "EVEN\n";
    }
    return 0;
}
