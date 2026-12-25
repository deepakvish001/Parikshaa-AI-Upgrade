#include <bits/stdc++.h>
using namespace std;

// t[i] is the type of junction i, parent[i] its parent (i = 2..n). Return n values mod 998244353.
vector<long long> workshopChance(int n, const vector<int>& t, const vector<int>& parent) {
    const long long M = 998244353;
    vector<long long> degree(n + 1, 0), topA(n + 1, 0), topB(n + 1, 0), a(n + 1, 0), b(n + 1, 0), value(n + 1, 0);
    for (int v = 2; v <= n; v++) {
        degree[v]++;
        degree[parent[v]]++;
    }
    for (int v = n; v >= 1; v--) {
        if (t[v]) {
            a[v] = t[v] == 1 ? 1 : 0;
        } else {
            long long base = ((degree[v] - topB[v]) % M + M) % M, e = M - 2, inverse = 1;
            while (e) {
                if (e & 1) inverse = inverse * base % M;
                base = base * base % M;
                e >>= 1;
            }
            a[v] = topA[v] % M * inverse % M;
            b[v] = inverse;
        }
        int p = parent[v];
        topA[p] += a[v];  // viz: fold
        topB[p] += b[v];
    }
    value[1] = a[1];
    for (int v = 2; v <= n; v++) value[v] = (a[v] + b[v] * value[parent[v]]) % M;
    return vector<long long>(value.begin() + 1, value.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> t[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (long long v : workshopChance(n, t, parent)) cout << v << ' ';
    cout << '\n';
    return 0;
}
