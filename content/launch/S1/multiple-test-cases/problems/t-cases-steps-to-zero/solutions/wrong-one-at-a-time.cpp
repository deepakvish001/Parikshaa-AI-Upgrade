#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n, k;
        cin >> n >> k;
        long long steps = 0;
        while (n > 0) {
            if (n % k == 0) {
                n /= k;
            } else {
                n--;              // one press per round: with n % k near 10^18 this never finishes in time
            }
            steps++;
        }
        cout << steps << "\n";
    }
    return 0;
}
