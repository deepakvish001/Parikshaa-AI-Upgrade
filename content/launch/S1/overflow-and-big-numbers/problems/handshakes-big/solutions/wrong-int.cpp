#include <iostream>
using namespace std;

int main() {
    int n;                            // n fits in int, but n * (n - 1) does not
    cin >> n;
    cout << n * (n - 1) / 2 << "\n";
    return 0;
}
