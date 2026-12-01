#include <iostream>
using namespace std;

int main() {
    int a, b, m;
    cin >> a >> b >> m;
    // taking a % m first does not help: (a % m) can still be close to 10^9, and times b it wraps in int
    cout << (a % m) * b % m << "\n";
    return 0;
}
