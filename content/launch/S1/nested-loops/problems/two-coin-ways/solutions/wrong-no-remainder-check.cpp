#include <iostream>
using namespace std;

int main() {
    int a, x, y;
    cin >> a >> x >> y;
    int count = 0;
    for (int p = 0; p * x <= a; p++) {
        int q = (a - p * x) / y;           // integer division rounds down: q * y may fall short of the rest
        if (q >= 0) {                      // always true, so every p is counted
            count++;
        }
    }
    cout << count << "\n";
    return 0;
}
