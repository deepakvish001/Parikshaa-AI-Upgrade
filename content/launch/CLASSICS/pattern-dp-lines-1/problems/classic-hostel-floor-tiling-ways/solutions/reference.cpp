#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

// Return the number of tilings of a 2 x n board, modulo MOD.
long long countLayouts(int n) {
    vector<long long> full(n + 1, 1), half(n + 1, 0);
    for (int i = 2; i <= n; i++) {
        half[i] = (half[i - 1] + full[i - 2]) % MOD;
        full[i] = (full[i - 1] + full[i - 2] + 2 * half[i - 1]) % MOD;  // viz: column
    }
    return full[n];
}

int main() {
    int n;
    cin >> n;
    cout << countLayouts(n) << '\n';
    return 0;
}
