#include <iostream>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    while (b != 0) {
        a = b;          // a is overwritten first ...
        b = a % b;      // ... so this is b % b, which is always 0
    }
    cout << a << "\n";
    return 0;
}
