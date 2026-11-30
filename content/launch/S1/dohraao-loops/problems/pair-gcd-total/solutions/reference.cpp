#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;                                    // viz: read
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = i + 1; j <= n; j++) {
            int a = i;
            int b = j;                           // viz: copy
            while (b != 0) {
                int r = a % b;
                a = b;
                b = r;
            }
            total += a;                          // viz: add
        }
    }
    cout << total << "\n";                       // viz: print
    return 0;
}
