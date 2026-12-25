#include <bits/stdc++.h>
using namespace std;

vector<int> usableMixes(int m, int k, const vector<int>& a, const vector<int>& s) {
    int size = 1 << m;
    vector<vector<int>> f(k + 1, vector<int>(size, 0));
    for (int x : a) f[0][x]++;
    for (int b = 0; b < m; b++)
        for (int v = 0; v < size; v++)
            if (v >> b & 1) f[0][v] += f[0][v ^ (1 << b)];
    vector<int> exact = f[0];
    for (int j = 1; j <= k; j++) {
        for (int v = 0; v < size; v++)
            for (int b = 0; b < m; b++)
                if (!(v >> b & 1)) f[j][v] += j == 1 ? exact[v | (1 << b)] - exact[v] : f[j - 1][v | (1 << b)];
    }
    vector<int> out;
    for (int v : s) {
        int total = 0;
        for (int j = 0; j <= k; j++) total += f[j][v];
        out.push_back(total);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, m, k;
    cin >> n >> q >> m >> k;
    vector<int> a(n), s(q);
    for (int& x : a) cin >> x;
    for (int& x : s) cin >> x;
    for (int v : usableMixes(m, k, a, s)) cout << v << ' ';
    cout << '\n';
    return 0;
}
