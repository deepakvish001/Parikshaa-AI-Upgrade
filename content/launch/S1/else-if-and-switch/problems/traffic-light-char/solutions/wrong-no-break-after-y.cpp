#include <iostream>
using namespace std;

int main() {
    char c;
    cin >> c;
    switch (c) {
        case 'R': cout << "STOP\n"; break;
        case 'Y': cout << "WAIT\n";         // break forgotten: Y falls into case 'G' and also prints GO
        case 'G': cout << "GO\n"; break;
        default: cout << "INVALID\n";
    }
    return 0;
}
