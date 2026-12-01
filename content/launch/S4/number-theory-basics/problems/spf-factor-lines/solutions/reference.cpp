#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> xs(q);
    int m = 1;
    for (int i = 0; i < q; i++) {
        cin >> xs[i];
        m = max(m, xs[i]);
    }
    // spf[v] = the smallest prime factor of v. It starts as v itself, which is right for primes.
    vector<int> spf(m + 1);
    for (int v = 0; v <= m; v++) spf[v] = v;
    for (long long p = 2; p * p <= m; p++) {
        if (spf[p] == p) {  // p is prime
            for (long long j = p * p; j <= m; j += p) {
                if (spf[j] == j) spf[j] = (int)p;  // only the smallest prime to reach j writes
            }
        }
    }
    string out;
    for (int i = 0; i < q; i++) {
        int x = xs[i];
        if (x == 1) {
            out += "1\n";  // viz: one
            continue;
        }
        string parts;
        while (x > 1) {
            int p = spf[x];
            int e = 0;
            while (x % p == 0) {
                x /= p;
                e++;
            }
            if (!parts.empty()) parts += ' ';
            parts += to_string(p) + "^" + to_string(e);  // viz: factor
        }
        out += parts;
        out += '\n';
    }
    cout << out;
    return 0;
}
