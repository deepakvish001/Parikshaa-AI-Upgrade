#include <bits/stdc++.h>
using namespace std;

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
    // phi[b] = how many a in 1..b share no factor with b. For every prime p, each multiple m
    // of p loses the fraction 1/p of what it has left.
    vector<int> phi(N + 1);
    for (int b = 0; b <= N; b++) phi[b] = b;
    for (int p = 2; p <= N; p++)
        if (phi[p] == p)  // still untouched, so p is a prime
            for (int m = p; m <= N; m += p) phi[m] -= phi[m] / p;
    // pre[b] = phi[2] + ... + phi[b]: up to about 3 * 10^11, so long long.
    vector<long long> pre(N + 1, 0);
    for (int b = 2; b <= N; b++) {
        pre[b] = pre[b - 1] + phi[b];  // viz: add
    }
    string out;
    for (int n : ns) {
        long long ans = pre[n];
        out += to_string(ans) + "\n";  // viz: answer
    }
    cout << out;
    return 0;
}
