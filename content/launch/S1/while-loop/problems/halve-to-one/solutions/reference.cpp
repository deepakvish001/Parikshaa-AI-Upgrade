#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                   // viz: read
    int steps = 0;
    while (n > 1) {
        n = n / 2;
        steps++;                // viz: halve
    }
    cout << steps << "\n";      // viz: print
    return 0;
}
