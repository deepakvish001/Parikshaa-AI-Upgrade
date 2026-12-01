#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                              // viz: read
    long long total = 0;
    int sign = 1;                                          // viz: start
    for (int i = 1; i <= n; i++) {
        total += sign * i;                                 // viz: add
        sign = -sign;
    }
    cout << total << "\n";                                 // viz: print
    return 0;
}
