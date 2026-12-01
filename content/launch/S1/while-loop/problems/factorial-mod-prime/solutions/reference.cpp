#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long MOD = 1000000007;
    long long n;
    cin >> n;                       // viz: read
    long long ans = 1;
    long long i = 1;
    while (i <= n) {
        ans = ans * i % MOD;        // viz: mul
        i++;
    }
    cout << ans << "\n";            // viz: print
    return 0;
}
