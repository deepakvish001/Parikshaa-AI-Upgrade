#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;                                 // viz: read-t
    while (t--) {
        int n;
        cin >> n;                             // viz: read-n
        long long g;
        cin >> g;                             // fresh for every case: the first length
        for (int i = 1; i < n; i++) {
            long long x;
            cin >> x;
            long long a = g, b = x;
            while (b > 0) {                   // Euclid: gcd(a, b) = gcd(b, a % b)
                long long r = a % b;
                a = b;
                b = r;
            }
            g = a;                            // viz: fold
        }
        cout << g << "\n";                    // viz: answer
    }
    return 0;
}
