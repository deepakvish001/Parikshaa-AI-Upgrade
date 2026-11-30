#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long g, b;
    cin >> g >> b;                              // viz: read
    long long bags = g / b;                     // viz: bags
    long long loose = g % b;                    // viz: loose
    cout << bags << " " << loose << "\n";       // viz: print
    return 0;
}
