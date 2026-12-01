#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;   // the number of rows is already read

    // yahan likho: for each row r (0 to n - 1), start with v = 1 and print it; then for k from 0 to r - 1 set v = v * (r - k) / (k + 1) (multiply first, 64-bit) and print a space and v
    // the values pass 2^31 - 1, so keep v in a long long

    return 0;
}
