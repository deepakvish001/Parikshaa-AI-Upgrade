#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b;
    cin >> a >> b;                       // viz: read
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;                           // viz: round
    }
    cout << a << "\n";                   // viz: print
    return 0;
}
