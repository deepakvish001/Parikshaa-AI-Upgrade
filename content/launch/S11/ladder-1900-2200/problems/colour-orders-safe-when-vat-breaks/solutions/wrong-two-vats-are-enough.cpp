#include <bits/stdc++.h>
using namespace std;

// vats are masks below 2^k. Return the number of safe orders.
int safeOrders(int k, const vector<int>& vats) {
    int size = 1 << k;
    vector<int> once(size, 0), twice(size, 0);
    for (int v : vats) {
        twice[v] |= once[v];
        once[v] |= v;
    }
    for (int j = 0; j < k; j++)
        for (int s = 0; s < size; s++) {
            if (!(s >> j & 1)) continue;
            int t = s ^ (1 << j);
            twice[s] |= twice[t] | (once[s] & once[t]);  // viz: merge
            once[s] |= once[t];
        }
    vector<int> fits(size, 0);
    for (int v : vats) fits[v]++;
    for (int j = 0; j < k; j++)
        for (int s = 0; s < size; s++)
            if (s >> j & 1) fits[s] += fits[s ^ (1 << j)];
    int total = 0;
    for (int order = 1; order < size; order++)
        if (once[order] == order && fits[order] >= 2) total++;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, n;
    cin >> k >> n;
    vector<int> vats(n);
    for (int& v : vats) cin >> v;
    cout << safeOrders(k, vats) << '\n';
    return 0;
}
