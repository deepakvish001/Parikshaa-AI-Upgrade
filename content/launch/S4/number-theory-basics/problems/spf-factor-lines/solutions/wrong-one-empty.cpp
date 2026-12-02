#include <bits/stdc++.h>
using namespace std;

// Mistake: no special case for x = 1. The while (x > 1) loop never runs, so the program
// prints an empty line instead of "1".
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
    vector<int> spf(m + 1);
    for (int v = 0; v <= m; v++) spf[v] = v;
    for (long long p = 2; p * p <= m; p++) {
        if (spf[p] == p) {
            for (long long j = p * p; j <= m; j += p) {
                if (spf[j] == j) spf[j] = (int)p;
            }
        }
    }
    string out;
    for (int i = 0; i < q; i++) {
        int x = xs[i];
        string parts;
        while (x > 1) {
            int p = spf[x];
            int e = 0;
            while (x % p == 0) {
                x /= p;
                e++;
            }
            if (!parts.empty()) parts += ' ';
            parts += to_string(p) + "^" + to_string(e);
        }
        out += parts;
        out += '\n';
    }
    cout << out;
    return 0;
}
