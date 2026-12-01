#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long x;
    cin >> x;                               // viz: read
    long long left = x - 1;                 // viz: left
    long long right = x + 1;                // viz: right
    cout << left << " " << right << "\n";   // viz: print
    return 0;
}
