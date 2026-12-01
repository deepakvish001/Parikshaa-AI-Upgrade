#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                // viz: read
    long long total = 0;                     // viz: start
    for (int i = 1; i <= n; i++) {           // fixed: <= so that n itself is added
        total += i;                          // viz: add
    }
    cout << total << "\n";                   // viz: done
    return 0;
}
