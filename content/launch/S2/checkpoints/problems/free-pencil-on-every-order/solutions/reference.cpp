#include <bits/stdc++.h>
using namespace std;

int paidFor(int x, int k) {
    return x - x / (k + 1);
}

long long totalPaid(int q, int k, const vector<int>& x) {
    long long total = 0;
    for (int i = 0; i < q; i++) {
        total += paidFor(x[i], k);  // viz: order
    }
    return total;
}

int main() {
    int q, k;
    cin >> q >> k;
    vector<int> x(q);
    for (int& v : x) cin >> v;
    cout << totalPaid(q, k, x) << '\n';
    return 0;
}
