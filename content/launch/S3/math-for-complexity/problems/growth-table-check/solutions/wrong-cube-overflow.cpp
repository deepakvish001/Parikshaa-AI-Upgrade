#include <bits/stdc++.h>
using namespace std;

// Bug: n * n * n in long long. For n above 2097151 the cube passes 2^63 - 1 and wraps,
// often to a negative or small number, so the program prints YES for n^3 when the answer is NO.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n, B;
        cin >> n >> B;
        long long L = __lg(n) + 1;
        bool cube = n * n * n <= B;
        bool power = n < 63 && (1LL << n) <= B;
        long long f = 1;
        bool fact = true;
        for (long long i = 2; i <= n; i++) {
            if (f > B / i) { fact = false; break; }
            f *= i;
        }
        bool fits[6] = { n <= B, n * L <= B, n <= B / n, cube, power, fact };
        for (int j = 0; j < 6; j++) {
            if (j) out += ' ';
            out += fits[j] ? "YES" : "NO";
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
