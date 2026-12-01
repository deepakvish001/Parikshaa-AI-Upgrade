#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b;
    cin >> a >> b;                              // viz: read
    int start = (a % 2 == 1) ? a : a + 1;       // viz: start
    for (int i = start; i <= b; i += 2) {
        if (i > start) cout << ' ';
        cout << i;                              // viz: add
    }
    cout << "\n";                               // viz: print
    return 0;
}
