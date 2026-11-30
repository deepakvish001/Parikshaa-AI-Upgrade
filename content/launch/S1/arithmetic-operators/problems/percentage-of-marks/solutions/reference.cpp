#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int o, t;
    cin >> o >> t;                      // viz: read
    int scaled = o * 100;               // viz: scale
    int p = scaled / t;                 // viz: divide
    cout << p << "\n";                 // viz: print
    return 0;
}
