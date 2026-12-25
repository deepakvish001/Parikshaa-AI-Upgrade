#include <bits/stdc++.h>
using namespace std;

// p[i] is the office above office i, for i = 2..n; a[i] is its bags. Index 0 is not used.
int winningMoves(long long k, const vector<int>& p, const vector<long long>& a) {
    int n = a.size() - 1;
    long long size = k + 1, total = 0;
    vector<char> odd(n + 1, 0);
    for (int v = 2; v <= n; v++) {
        odd[v] = !odd[p[v]];
        if (odd[v]) total ^= a[v] % size;
    }
    if (total == 0) return 0;
    int count = 0;
    for (int v = 2; v <= n; v++) {
        int u = odd[v] ? v : p[v];
        long long now = a[u] % size, want = now ^ total;
        if (odd[v] && want < size) {
            long long t = ((odd[v] ? now - want : want - now) + size) % size;
            if (t >= 1 && t <= a[v]) count++;  // viz: good
        }
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> p(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> p[i];
    vector<long long> a(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    cout << winningMoves(k, p, a) << '\n';
    return 0;
}
