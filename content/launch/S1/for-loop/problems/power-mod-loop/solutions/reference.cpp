#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long MOD = 1000000007LL;
    long long a;
    int b;
    cin >> a >> b;                                         // viz: read
    long long result = 1;                                  // viz: start
    for (int i = 1; i <= b; i++) {
        result = result * a % MOD;                         // viz: step
    }
    cout << result << "\n";                                // viz: print
    return 0;
}
