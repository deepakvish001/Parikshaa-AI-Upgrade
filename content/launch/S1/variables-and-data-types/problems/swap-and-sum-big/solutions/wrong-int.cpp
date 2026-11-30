#include <iostream>
using namespace std;

int main() {
    int p = 0, q = 0;   // 10^18 does not fit in int: the read fails and the values are wrong
    cin >> p >> q;
    int temp = p;
    p = q;
    q = temp;
    cout << p << " " << q << "\n";
    cout << p + q << "\n";
    return 0;
}
