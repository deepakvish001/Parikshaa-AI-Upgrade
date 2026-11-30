#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b;
    cin >> a >> b;                      // viz: read
    int bigger = a;                     // viz: guess
    if (b > bigger) {                   // viz: check
        bigger = b;                     // viz: take
    }
    cout << bigger << "\n";             // viz: print
    return 0;
}
