#include <iostream>
using namespace std;

int main() {
    int n;                      // int: 10^18 does not fit, cin gives up and n becomes 2147483647
    cin >> n;
    int steps = 0;
    while (n > 1) {
        n = n / 2;
        steps++;
    }
    cout << steps << "\n";
    return 0;
}
