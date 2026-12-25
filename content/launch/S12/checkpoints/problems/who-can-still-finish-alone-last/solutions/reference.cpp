#include <bits/stdc++.h>
using namespace std;

int possibleLast(int n, long long u, const vector<long long>& v) {
    vector<long long> order(v);
    sort(order.begin(), order.end());
    int total = 0, k = 0;
    long long prefix = 0;
    for (int i = 0; i < n; i++) {
        long long x = order[i];
        while (k < n && order[k] <= x) {
            prefix += order[k];  // viz: take
            k++;
        }
        if (k * (x + 1) - prefix - 1 <= u) total++;  // viz: test
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long u;
    cin >> n >> u;
    vector<long long> v(n);
    for (auto& x : v) cin >> x;
    cout << possibleLast(n, u, v) << '\n';
    return 0;
}
