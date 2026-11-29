#include <iostream>
using namespace std;

int main() {
    const long long MOD = 1000000007;
    int n;
    cin >> n;
    long long a = 0, b = 1;
    int i = 0;
    while (i < n) {
        a = b;                  // a is overwritten first ...
        b = (a + b) % MOD;      // ... so this is b + b: the values double instead
        i++;
    }
    cout << a << "\n";
    return 0;
}
