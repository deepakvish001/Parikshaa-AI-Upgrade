#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                       // viz: read
    long long x = 1;                // long long: x can pass 2^31 - 1
    int count = 0;                  // viz: start
    while (x <= n) {
        x = 2 * x + 1;              // viz: grow
        count = count + 1;          // viz: count
    }
    cout << x << " " << count << "\n"; // viz: print
    return 0;
}
