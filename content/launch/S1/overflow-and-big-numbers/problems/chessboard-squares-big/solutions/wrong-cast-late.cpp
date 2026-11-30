#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // the box on the left is 64-bit, but n * (n + 1) * (2 * n + 1) is worked out in int and wraps
    long long squares = n * (n + 1) * (2 * n + 1) / 6;
    cout << squares << "\n";
    return 0;
}
