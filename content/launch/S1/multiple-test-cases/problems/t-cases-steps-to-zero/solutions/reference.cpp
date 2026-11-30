#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;                                     // viz: read-t
    while (t--) {
        long long n, k;
        cin >> n >> k;                            // viz: read-case
        long long steps = 0;                      // fresh for every case; can reach about 10^18
        while (n > 0) {
            long long r = n % k;                  // presses of -1 to reach a multiple of k
            steps += r;
            n -= r;                               // viz: subtract
            if (n > 0) {
                n /= k;
                steps += 1;                       // viz: divide
            }
        }
        cout << steps << "\n";                    // viz: answer
    }
    return 0;
}
