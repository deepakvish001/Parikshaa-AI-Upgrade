#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                        // viz: read
    for (int i = 1; i <= n; i++) {
        long long rowSum = 0;
        for (int j = 1; j <= n; j++) {
            rowSum += i * j;                         // viz: add
        }
        cout << rowSum << "\n";                      // viz: row
    }
    return 0;
}
