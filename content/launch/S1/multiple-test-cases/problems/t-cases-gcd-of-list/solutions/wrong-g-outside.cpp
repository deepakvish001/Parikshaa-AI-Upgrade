#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    long long g = 0;              // made once, before all cases: each case goes on from the last gcd
    while (t--) {
        int n;
        cin >> n;
        for (int i = 0; i < n; i++) {
            long long x;
            cin >> x;
            long long a = g, b = x;
            while (b > 0) {
                long long r = a % b;
                a = b;
                b = r;
            }
            g = a;
        }
        cout << g << "\n";
    }
    return 0;
}
