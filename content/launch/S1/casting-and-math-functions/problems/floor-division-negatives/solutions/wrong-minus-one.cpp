#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << (a - 1) / b << "\n";     // hopes that "one less" fixes negatives; it breaks 6 3 and -4 3
    return 0;
}
