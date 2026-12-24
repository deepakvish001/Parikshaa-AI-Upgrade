#include <bits/stdc++.h>
using namespace std;

long long reworkCost(const vector<int>& a, const vector<int>& b, long long f) {
    int m = b.size();
    vector<long long> prev(m + 1), cur(m + 1);
    for (int j = 0; j <= m; j++) prev[j] = j * f;
    for (int i = 1; i <= (int)a.size(); i++) {
        cur[0] = i * f;
        for (int j = 1; j <= m; j++) {
            long long best = prev[j - 1] + abs(a[i - 1] - b[j - 1]);
            best = min(best, prev[j] + f);
            cur[j] = min(best, cur[j - 1] + f);
        }
        prev = cur;  // viz: row
    }
    return prev[m];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long f;
    cin >> n >> m >> f;
    vector<int> a(n), b(m);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    cout << reworkCost(a, b, f) << '\n';
    return 0;
}
