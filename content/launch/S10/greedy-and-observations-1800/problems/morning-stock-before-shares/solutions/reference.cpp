#include <bits/stdc++.h>
using namespace std;

long long morningStock(long long F, const vector<long long>& d, const vector<long long>& c) {
    long long need = F;
    for (int i = (int)d.size() - 1; i >= 0; i--) {
        long long m = need + c[i];
        need = m > 0 ? m + (m - 1) / (d[i] - 1) : 0;  // viz: back
        if (need > 1000000000000000LL) return -1;
    }
    return need;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long F;
    cin >> n >> F;
    vector<long long> d(n), c(n);
    for (int i = 0; i < n; i++) cin >> d[i] >> c[i];
    cout << morningStock(F, d, c) << '\n';
    return 0;
}
