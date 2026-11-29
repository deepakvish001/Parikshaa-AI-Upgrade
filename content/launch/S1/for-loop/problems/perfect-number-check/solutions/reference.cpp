#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                                         // viz: read
    long long total = 0;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            total += i;                               // viz: small
            if (i != n / i) {
                total += n / i;                       // viz: big
            }
        }
    }
    total -= n;                                       // viz: remove
    cout << (total == n ? "PERFECT" : "NOT PERFECT") << "\n";   // viz: print
    return 0;
}
