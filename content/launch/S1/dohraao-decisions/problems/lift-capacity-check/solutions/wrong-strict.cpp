#include <iostream>
using namespace std;

int main() {
    int p, w;
    cin >> p >> w;
    if (p < 8 && w < 680) {         // < instead of <=: exactly 8 people or exactly 680 kg is wrongly an overload
        cout << "OK\n";
    } else {
        cout << "OVERLOAD\n";
    }
    return 0;
}
