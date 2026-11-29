#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int l, w, h;
    cin >> l >> w >> h;                     // viz: read
    long long base = 1LL * l * w;           // viz: base
    long long vol = base * h;               // viz: volume
    cout << vol << "\n";                    // viz: print
    return 0;
}
