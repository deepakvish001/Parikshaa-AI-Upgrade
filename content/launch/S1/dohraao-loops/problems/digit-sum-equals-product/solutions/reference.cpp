#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read
    int count = 0;
    for (int x = 1; x <= n; x++) {
        int m = x;
        int s = 0;
        int p = 1;
        while (m > 0) {
            int d = m % 10;
            s += d;
            p *= d;
            m /= 10;
        }
        if (s == p) {
            count++;                          // viz: found
        }
    }
    cout << count << "\n";                    // viz: print
    return 0;
}
