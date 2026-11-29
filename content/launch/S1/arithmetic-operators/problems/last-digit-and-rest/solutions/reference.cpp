#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                       // viz: read
    int d = n % 10;                 // viz: last
    int r = n / 10;                 // viz: rest
    cout << d << " " << r << "\n";  // viz: print
    return 0;
}
