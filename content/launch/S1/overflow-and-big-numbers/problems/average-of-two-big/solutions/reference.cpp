#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b;
    cin >> a >> b;              // viz: read
    long long s = a + b;        // viz: add
    long long avg = s / 2;      // viz: halve
    cout << avg << "\n";        // viz: print
    return 0;
}
