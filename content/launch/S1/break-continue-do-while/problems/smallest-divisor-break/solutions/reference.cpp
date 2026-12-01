#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;                                        // viz: read
    long long answer = n;                            // viz: start
    for (long long d = 2; d * d <= n; d++) {
        if (n % d == 0) {                            // viz: try
            answer = d;                              // viz: hit
            break;
        }
    }
    cout << answer << "\n";                          // viz: print
    return 0;
}
