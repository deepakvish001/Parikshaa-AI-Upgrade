#include <iostream>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        total = 0;                     // reset in the wrong loop: only the last row is kept
        for (int j = 1; j <= m; j++) {
            total += i * j;
        }
    }
    cout << total << "\n";
    return 0;
}
