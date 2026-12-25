#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    const long long M = 1000000007;
    vector<long long> c(n + 1, 0), s(n + 1, 0), q(n + 1, 0);
    c[1] = 1;
    while (m--) {
        long long u, v, w;
        cin >> u >> v >> w;
        c[v] = (c[v] + c[u]) % M;
        s[v] = (s[v] + s[u] + w * c[u]) % M;
        q[v] = (q[v] + q[u] + 2 * w * s[u] + w * w % M * c[u]) % M;
    }
    cout << q[n] << '\n';
}
