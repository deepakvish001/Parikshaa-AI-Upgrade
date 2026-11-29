#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    long long l, w;
    cin >> l >> w;                // reads T, but then handles only the first field
    cout << l * w << "\n";        // no loop over the cases: 1 line instead of T lines
    return 0;
}
