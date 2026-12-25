#include <bits/stdc++.h>
using namespace std;

int countBases(int m, const vector<int>& a) {
    int size = 1 << m;
    vector<int> common(size, size - 1);
    for (int x : a) common[x] = x;
    for (int b = 0; b < m; b++)
        for (int v = 0; v < size; v++)
            if (!(v >> b & 1)) common[v] &= common[v | (1 << b)];  // viz: merge
    int total = 0;
    for (int v = 0; v < size; v++) total += common[v] == v;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countBases(m, a) << '\n';
    return 0;
}
