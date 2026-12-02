#include <bits/stdc++.h>
using namespace std;

// Mistake: the outer loop runs p up to m and computes p * p in a 32-bit int. For a prime
// p >= 46349, p * p passes 2^31 - 1 and wraps to a negative index, so the inner loop writes
// far outside the vector (undefined behaviour, usually a crash).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> ns(q);
    int m = 1;
    for (int i = 0; i < q; i++) {
        cin >> ns[i];
        m = max(m, ns[i]);
    }
    vector<char> isPrime(m + 1, 1);
    isPrime[0] = 0;
    isPrime[1] = 0;
    for (int p = 2; p <= m; p++) {
        if (isPrime[p]) {
            for (int j = p * p; j <= m; j += p) isPrime[j] = 0;
        }
    }
    vector<int> cnt(m + 1, 0);
    for (int x = 1; x <= m; x++) cnt[x] = cnt[x - 1] + isPrime[x];
    string out;
    for (int i = 0; i < q; i++) {
        out += to_string(cnt[ns[i]]);
        out += '\n';
    }
    cout << out;
    return 0;
}
