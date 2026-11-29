#include <iostream>
using namespace std;

int main() {
    int c;
    cin >> c;
    int f = 9 / 5 * c + 32;   // 9 / 5 is 1 in whole numbers, so this is just c + 32
    cout << f << "\n";
    return 0;
}
