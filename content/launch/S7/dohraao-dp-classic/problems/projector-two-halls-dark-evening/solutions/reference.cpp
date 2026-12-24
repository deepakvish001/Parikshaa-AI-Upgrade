#include <bits/stdc++.h>
using namespace std;

long long mostEarned(int k, const vector<int>& x, const vector<int>& y) {
    const long long LOW = -(1LL << 60);
    vector<long long> one(k + 1, LOW), two(k + 1, LOW);
    one[0] = x[0], two[0] = y[0];
    long long best = max(x[0], y[0]);
    for (size_t i = 1; i < x.size(); i++) {
        for (int u = k; u > 0; u--) {
            long long p = one[u], q = two[u];
            one[u] = max(p + x[i], two[u - 1]);
            two[u] = max(q + y[i], one[u - 1]);
        }
        one[0] += x[i], two[0] += y[i];
        best = max(*max_element(one.begin(), one.end()), *max_element(two.begin(), two.end()));  // viz: evening
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> x(n), y(n);
    for (int& v : x) cin >> v;
    for (int& v : y) cin >> v;
    cout << mostEarned(k, x, y) << '\n';
    return 0;
}
