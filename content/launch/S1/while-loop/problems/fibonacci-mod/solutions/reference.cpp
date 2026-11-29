#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long MOD = 1000000007;
    int n;
    cin >> n;                            // viz: read
    long long a = 0;   // F(i)
    long long b = 1;   // F(i + 1)
    int i = 0;
    while (i < n) {
        long long c = (a + b) % MOD;
        a = b;
        b = c;
        i++;                             // viz: round
    }
    cout << a << "\n";                   // viz: print
    return 0;
}
