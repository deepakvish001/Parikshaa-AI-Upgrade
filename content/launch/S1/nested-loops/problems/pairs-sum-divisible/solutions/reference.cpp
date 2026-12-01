#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;                           // viz: read
    int count = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = i + 1; j <= n; j++) {
            if ((i + j) % k == 0) {
                count++;                     // viz: found
            }
        }
    }
    cout << count << "\n";                   // viz: print
    return 0;
}
