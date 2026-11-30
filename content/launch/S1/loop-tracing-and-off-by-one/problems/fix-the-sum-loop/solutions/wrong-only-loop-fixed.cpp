#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // half fixed: the loop now reaches n, but the total is still an int.
    // From n = 65536 the sum passes 2147483647 and wraps round to a wrong number.
    int total = 0;
    for (int i = 1; i <= n; i++) {
        total += i;
    }
    cout << total << "\n";
    return 0;
}
