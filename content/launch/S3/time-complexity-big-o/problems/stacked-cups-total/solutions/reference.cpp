#include <bits/stdc++.h>
using namespace std;

// Total = n(n+1)(n+2) / 6. One of the 3 factors is a multiple of 3 and at least one is even,
// so divide those first: every step stays exact and the product stays far below 2^63.
long long totalCups(long long n) {
    long long f[3] = {n, n + 1, n + 2};   // viz: start
    for (int j = 0; j < 3; j++) {
        if (f[j] % 3 == 0) {
            f[j] /= 3;                    // viz: three
            break;
        }
    }
    for (int j = 0; j < 3; j++) {
        if (f[j] % 2 == 0) {
            f[j] /= 2;                    // viz: two
            break;
        }
    }
    long long total = f[0] * f[1] * f[2];   // viz: product
    return total;
}

int main() {
    long long n;
    cin >> n;
    long long answer = totalCups(n);   // viz: answer
    cout << answer << "\n";
    return 0;
}
