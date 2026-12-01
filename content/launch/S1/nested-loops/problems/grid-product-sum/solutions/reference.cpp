#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;                                   // viz: read
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            total += i * j;                          // viz: add
        }
    }
    cout << total << "\n";                           // viz: print
    return 0;
}
