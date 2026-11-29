#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                               // viz: read
    long long sq = n * n;                   // viz: square
    long long cube = sq * n;                // viz: cube
    cout << cube << "\n";                   // viz: print
    return 0;
}
