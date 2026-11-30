#include <iostream>
using namespace std;

int main() {
    long long x;
    cin >> x;
    if (x > 0) {             // the comparison points the wrong way: positive values are made negative
        x = -x;
    }
    cout << x << "\n";
    return 0;
}
