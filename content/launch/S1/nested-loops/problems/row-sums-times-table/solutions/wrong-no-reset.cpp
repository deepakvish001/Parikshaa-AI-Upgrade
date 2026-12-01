#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long rowSum = 0;              // created once, before the outer loop
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            rowSum += i * j;           // keeps adding on top of the earlier rows
        }
        cout << rowSum << "\n";
    }
    return 0;
}
