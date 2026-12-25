#include <bits/stdc++.h>
using namespace std;

vector<int> usableMixes(int m, int k, const vector<int>& a, const vector<int>& s) {
    int size = 1 << m;
    k = min(k, 1);
    vector<vector<int>> f(k + 1, vector<int>(size, 0));
    for (int x : a) f[0][x]++;
    for (int b = 0; b < m; b++)
        for (int low = 0; low < size; low++) {
            if (low >> b & 1) continue;
            int high = low | (1 << b);
            for (int j = k; j >= 0; j--) {
                int old = f[j][low];
                if (j) f[j][low] += f[j - 1][high];
                f[j][high] += old;  // viz: add
            }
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
