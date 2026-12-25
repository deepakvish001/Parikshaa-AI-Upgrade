#include <bits/stdc++.h>
using namespace std;

// people and par are indexed 1..n (par from 2). Return the total modulo 1000000007.
long long totalRadioCalls(int n, const vector<int>& people, const vector<int>& par) {
    const long long M = 1000000007;
    vector<long long> ways(n + 1, 1), one(n + 1), two(n + 1), three(n + 1), done(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        one[i] = people[i] % M;
        two[i] = one[i] * one[i] % M;
        three[i] = two[i] * one[i] % M;
    }
    for (int v = n; v >= 2; v--) {
        int u = par[v];
        long long a = ways[u], b = ways[v];
        long long x1 = one[u], x2 = two[u], x3 = three[u];
        long long y1 = one[v], y2 = two[v], y3 = three[v];
        done[u] = (2 * ((done[u] * b + done[v] * a) % M) + a * y3) % M;  // viz: close
        one[u] = (2 * x1 * b + a * y1) % M;
        two[u] = (2 * (x2 * b % M) + 2 * (x1 * y1 % M) + a * y2) % M;
        three[u] = (2 * (x3 * b % M) + 3 * (x2 * y1 % M) + 3 * (x1 * y2 % M) + a * y3) % M;  // viz: grow
        ways[u] = 2 * a * b % M;
    }
    return (done[1] + three[1]) % M;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> people(n + 1), par(n + 1);
    for (int i = 1; i <= n; i++) cin >> people[i];
    for (int i = 2; i <= n; i++) cin >> par[i];
    cout << totalRadioCalls(n, people, par) << '\n';
    return 0;
}
