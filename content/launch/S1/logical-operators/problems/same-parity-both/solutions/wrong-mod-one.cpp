#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    // odd tested with % 2 == 1: in C++ a negative odd number gives -1, not 1
    if (a % 2 == 1 && b % 2 == 1 || a % 2 == 0 && b % 2 == 0) {
        cout << "SAME\n";
    } else {
        cout << "DIFFERENT\n";
    }
    return 0;
}
