#include <bits/stdc++.h>
using namespace std;

long long cheapestStock(long long m, long long k, long long C, vector<long long> left) {
    long long paid = 0, best = LLONG_MAX, orders = 0;
    while (true) {
        int total = paid + orders * C;
        long long top = 0;
        for (long long x : left) {
            total += (x + k - 1) / k;
            top = max(top, x);
        }
        if (total < best) best = total;  // viz: better
        if (top == 0) return best;
        for (long long& x : left) {
            paid += (x % m + k - 1) / k;  // viz: peel
            x /= m;
        }
        orders++;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long m, k, C;
    cin >> n >> m >> k >> C;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << cheapestStock(m, k, C, a) << '\n';
    return 0;
}
