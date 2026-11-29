#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        int g;                    // 32-bit: a length above 2147483647 cannot be read
        cin >> g;
        for (int i = 1; i < n; i++) {
            int x;
            cin >> x;
            int a = g, b = x;
            while (b > 0) {
                int r = a % b;
                a = b;
                b = r;
            }
            g = a;
        }
        cout << g << "\n";
    }
    return 0;
}
