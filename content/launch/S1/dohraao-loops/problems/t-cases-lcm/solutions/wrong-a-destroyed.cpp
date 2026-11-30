#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        long long y = b;             // b is copied, but Euclid runs on a itself
        while (y != 0) {
            long long r = a % y;
            a = y;
            y = r;
        }
        long long g = a;             // right gcd...
        cout << a / g * b << "\n";   // ...but a is now g, so this prints just b
    }
    return 0;
}
