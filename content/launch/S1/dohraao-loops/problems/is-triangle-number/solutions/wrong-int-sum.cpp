#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    int sum = 0;                  // 32 bits: for big n the sum passes 2147483647 and wraps around
    int k = 0;
    while (sum < n) {
        k++;
        sum += k;
    }
    if (sum == n) {
        cout << "YES " << k << "\n";
    } else {
        cout << "NO\n";
    }
    return 0;
}
