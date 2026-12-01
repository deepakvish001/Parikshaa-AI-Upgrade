#include <iostream>
using namespace std;

int main() {
    int l, w, h;
    cin >> l >> w >> h;
    long long vol = l * w * 1LL * h;   // the 1LL comes too late: l * w is done in int first
    cout << vol << "\n";
    return 0;
}
