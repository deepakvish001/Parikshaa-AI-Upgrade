#include <bits/stdc++.h>
using namespace std;

// Mistake: phi[m] -= m / p instead of phi[m] -= phi[m] / p. It takes 1/p of the original m,
// not of what is left, so a number with 2 or more primes loses too much: phi(6) becomes 1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> ns(q);
    int N = 1;
    for (auto& n : ns) {
        cin >> n;
        N = std::max(N, n);
    }
    vector<long long> phi(N + 1);
    for (int b = 0; b <= N; b++) phi[b] = b;
    vector<char> composite(N + 1, 0);
    for (int p = 2; p <= N; p++) {
        if (composite[p]) continue;
        for (int m = p; m <= N; m += p) {
            if (m > p) composite[m] = 1;
            phi[m] -= m / p;
        }
    }
    vector<long long> pre(N + 1, 0);
    for (int b = 2; b <= N; b++) pre[b] = pre[b - 1] + phi[b];
    for (int n : ns) cout << pre[n] << "\n";
    return 0;
}
