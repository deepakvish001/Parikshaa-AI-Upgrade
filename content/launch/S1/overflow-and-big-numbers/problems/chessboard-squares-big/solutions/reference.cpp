#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                                           // viz: read
    long long product = n * (n + 1) * (2 * n + 1);      // viz: product
    long long squares = product / 6;                    // viz: divide
    cout << squares << "\n";                            // viz: print
    return 0;
}
